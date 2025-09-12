const fs = require("fs");
const path = require("path");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

const ROOT_DIR = path.resolve(__dirname, "src");

function getAllFiles(dir) {
  let results = [];
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(getAllFiles(fullPath));
    } else if (file.endsWith(".js") || file.endsWith(".jsx")) {
      results.push(fullPath);
    }
  }
  return results;
}

function checkFile(filePath) {
  const code = fs.readFileSync(filePath, "utf8");

  let ast;
  try {
    ast = parser.parse(code, {
      sourceType: "module",
      plugins: ["jsx", "classProperties", "typescript"],
    });
  } catch (e) {
    console.error(`Error parseando ${filePath}: ${e.message}`);
    return;
  }

  const imports = [];

  traverse(ast, {
    ImportDeclaration({ node }) {
      if (node.specifiers.length === 0) return; // imports solo de side-effect
      node.specifiers.forEach((specifier) => {
        imports.push({
          name: specifier.local.name,
          line: node.loc.start.line,
          source: node.source.value,
        });
      });
    },
  });

  const usedNames = new Set();

  traverse(ast, {
    Identifier({ node }) {
      usedNames.add(node.name);
    },
    JSXIdentifier({ node }) {
      usedNames.add(node.name);
    },
  });

  const unusedImports = imports.filter((imp) => !usedNames.has(imp.name));

  if (unusedImports.length > 0) {
    console.log(`Archivo: ${filePath}`);
    unusedImports.forEach((imp) => {
      console.log(
        `  Línea ${imp.line}: ${imp.name} importado desde '${imp.source}' no usado`
      );
    });
  }
}

// Ejecutar
const allFiles = getAllFiles(ROOT_DIR);
allFiles.forEach(checkFile);
