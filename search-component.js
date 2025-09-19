#!/usr/bin/env node
/*
  search-component "ComponentName"

  - Finds component declaration (const ComponentName = ... or function ComponentName ... or export default function ...)
  - Infers props shape from:
      * function params (props destructure)
      * const ComponentName = ({ a, b }) => ...
      * PropTypes (basic support)
  - Scans all files for usages via import and JSX tags
  - Compares used props vs declared props
  - Prints colorized report with clickable file:line links in many terminals
*/

const fs = require('fs');
const path = require('path');
const { parse } = require('@babel/parser');
const traverse = require('@babel/traverse').default;
let chalk;

const ROOT = process.cwd();
const SRC_DIRS = [
  path.join(ROOT, 'src'),
  path.join(ROOT, 'app'),
];

function isCodeFile(file) {
  return /(\.(j|t)sx?|\.mjs)$/.test(file) && !file.includes('node_modules');
}

function readFileSafe(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (e) {
    return null;
  }
}

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      walk(full, results);
    } else if (isCodeFile(full)) {
      results.push(full);
    }
  }
  return results;
}

function parseAst(code, filePath) {
  return parse(code, {
    sourceType: 'unambiguous',
    plugins: [
      'jsx',
      'classProperties',
      'dynamicImport',
      'objectRestSpread',
      ['decorators', { decoratorsBeforeExport: true }],
      'typescript',
    ],
    sourceFilename: filePath,
  });
}

function getDeclaredPropsFromParams(params) {
  // Supports: ({ a, b, c }) or (props) (best-effort)
  if (!params || params.length === 0) return { kind: 'unknown', props: new Set() };
  const first = params[0];
  if (first.type === 'ObjectPattern') {
    const set = new Set();
    first.properties.forEach((p) => {
      if (p.type === 'ObjectProperty') {
        const key = p.key.name || (p.key.value ?? undefined);
        if (key) set.add(key);
      } else if (p.type === 'RestElement') {
        // rest means open shape
      }
    });
    return { kind: 'explicit', props: set };
  }
  // Non-destructured
  return { kind: 'props-param', props: new Set() };
}

function extractPropTypes(ast, componentName) {
  const set = new Set();
  traverse(ast, {
    AssignmentExpression(path) {
      const { left, right } = path.node;
      if (
        left.type === 'MemberExpression' &&
        ((left.object.type === 'Identifier' && left.object.name === componentName) ||
          (left.object.type === 'MemberExpression' && left.object.property.name === 'default')) &&
        left.property && left.property.name === 'propTypes'
      ) {
        if (right && right.type === 'ObjectExpression') {
          right.properties.forEach((prop) => {
            if (prop.type === 'ObjectProperty' && prop.key) {
              const key = prop.key.name || prop.key.value;
              if (key) set.add(key);
            }
          });
        }
      }
    },
  });
  return set;
}

function findComponentDefinition(files, componentName) {
  for (const file of files) {
    const code = readFileSafe(file);
    if (!code) continue;
    let ast;
    try {
      ast = parseAst(code, file);
    } catch (e) {
      continue;
    }
    let found = null;
    traverse(ast, {
      VariableDeclarator(path) {
        if (
          path.node.id &&
          path.node.id.type === 'Identifier' &&
          path.node.id.name === componentName &&
          (path.node.init && (path.node.init.type === 'ArrowFunctionExpression' || path.node.init.type === 'FunctionExpression'))
        ) {
          found = { file, node: path.node.init };
          path.stop();
        }
      },
      FunctionDeclaration(path) {
        if (path.node.id && path.node.id.name === componentName) {
          found = { file, node: path.node };
          path.stop();
        }
      },
      ExportDefaultDeclaration(path) {
        const decl = path.node.declaration;
        if (decl && decl.type === 'FunctionDeclaration' && decl.id && decl.id.name === componentName) {
          found = { file, node: decl };
          path.stop();
        }
      },
    });
    if (found) {
      // props from params
      const params = found.node.params || [];
      const fromParams = getDeclaredPropsFromParams(params);
      const proptypes = extractPropTypes(ast, componentName);
      const declared = new Set([...fromParams.props, ...proptypes]);
      return { file, ast, declaredProps: declared, declaredKind: fromParams.kind };
    }
  }
  return null;
}

function getJsxUsedProps(ast, componentLocalName) {
  const used = [];
  traverse(ast, {
    JSXOpeningElement(path) {
      const nameNode = path.node.name;
      let tagName = null;
      if (nameNode.type === 'JSXIdentifier') tagName = nameNode.name;
      if (nameNode.type === 'JSXMemberExpression') return; // skip <Foo.Bar>
      if (tagName !== componentLocalName) return;
      const props = new Set();
      path.node.attributes.forEach((attr) => {
        if (attr.type === 'JSXAttribute') {
          const key = attr.name.name;
          if (key) props.add(key);
        } else if (attr.type === 'JSXSpreadAttribute') {
          props.add('*spread*');
        }
      });
      used.push({ loc: path.node.loc && path.node.loc.start, props });
    },
  });
  return used;
}

function findUsages(files, componentName, definitionFile) {
  const results = [];
  for (const file of files) {
    if (file === definitionFile) continue;
    const code = readFileSafe(file);
    if (!code) continue;
    let ast;
    try { ast = parseAst(code, file); } catch { continue; }
    // Map imports
    let localNames = new Set();
    traverse(ast, {
      ImportDeclaration(path) {
        const src = path.node.source.value;
        const base = typeof src === 'string' ? src.split('/').pop() : undefined;
        path.node.specifiers.forEach((s) => {
          if (s.type === 'ImportDefaultSpecifier') {
            const localName = s.local && s.local.name;
            if (localName === componentName || base === componentName) {
              localNames.add(localName || componentName);
            }
          } else if (s.type === 'ImportSpecifier') {
            const importedName = s.imported && (s.imported.name || (s.imported.value ?? undefined));
            const localName = s.local && s.local.name;
            if (importedName === componentName) {
              localNames.add(localName || importedName);
            }
          }
        });
      },
    });
    if (localNames.size === 0) {
      // also consider global JSX usage without import (unlikely)
      localNames.add(componentName);
    }
    for (const localName of localNames) {
      const usages = getJsxUsedProps(ast, localName);
      usages.forEach((u) => results.push({ file, ...u }));
    }
  }
  return results;
}

function printReport({ name, definition, usages }) {
  const header = `${chalk.bold.cyan('Component')}: ${chalk.bold(name)}`;
  console.log(header);
  if (!definition) {
    console.log(chalk.red('  No definition found.'));
    return;
  }
  console.log(`  ${chalk.gray('Defined at')}: ${chalk.underline(definition.file)}`);
  const declared = Array.from(definition.declaredProps).sort();
  console.log(`  ${chalk.gray('Declared props')}: ${declared.length ? declared.join(', ') : chalk.yellow('(unknown)')}`);

  if (usages.length === 0) {
    console.log(chalk.yellow('  No usages found.'));
    return;
  }
  console.log(`\n${chalk.bold('Usages')} (${usages.length})`);
  for (const u of usages) {
    const fileLink = `${u.file}${u.loc ? `:${u.loc.line}` : ''}`;
    const props = Array.from(u.props).sort();
    const hasSpread = u.props.has('*spread*');
    const missing = [];
    const extra = [];
    if (definition.declaredProps.size > 0) {
      for (const p of definition.declaredProps) {
        if (p === '*spread*') continue;
        if (!u.props.has(p) && !hasSpread) missing.push(p);
      }
      for (const p of u.props) {
        if (p === '*spread*') continue;
        if (!definition.declaredProps.has(p)) extra.push(p);
      }
    }
    const okColor = missing.length === 0 && extra.length === 0 ? chalk.green : chalk.white;
    console.log(`  ${okColor(fileLink)}`);
    if (props.length) console.log(`    props: ${props.join(', ')}`);
    if (hasSpread) console.log(`    ${chalk.yellow('uses spread props (...) – comparison may be incomplete')}`);
    if (missing.length) console.log(`    ${chalk.red('missing')}: ${missing.join(', ')}`);
    if (extra.length) console.log(`    ${chalk.green('extra')}: ${extra.join(', ')}`);
  }
}

async function main() {
  // Load ESM-only chalk dynamically from CommonJS context
  chalk = (await import('chalk')).default;
  const arg = process.argv.slice(2).join(' ').trim();
  if (!arg) {
    console.error('Usage: search-component "ComponentName"');
    process.exit(1);
  }
  const componentName = arg.replace(/^["']|["']$/g, '');
  const files = SRC_DIRS.flatMap((d) => walk(d));
  const definition = findComponentDefinition(files, componentName);
  const usages = findUsages(files, componentName, definition ? definition.file : null);
  printReport({ name: componentName, definition, usages });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


