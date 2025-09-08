#!/usr/bin/env node
/*
 High-level: Traverse src/translation, take es JSONs as source, translate into 8 languages
 (ch, en, fr, ge, it, jp, pt) using OpenAI gpt-4o-mini, preserve placeholders, and generate
 an in-memory ZIP mirroring the structure, saved as translation_bundle.zip at project root.
*/

// console usage is intentional for CLI feedback
const fsp = require('fs/promises');
const path = require('path');

// External deps expected to be installed by the user: axios, jszip, p-limit
// npm i axios jszip p-limit
const JSZip = require('jszip');
const pLimit = require('p-limit');
const axios = require('axios');

// Axios client will be constructed at runtime

const PROJECT_ROOT = process.cwd();
const SOURCE_DIR = path.join(PROJECT_ROOT, 'src', 'translation');
const OUTPUT_ZIP_PATH = path.join(PROJECT_ROOT, 'translation_bundle.zip');

// Canonical set of language folder names (as found in the repo)
const LANGUAGE_FOLDERS = ['ch', 'en', 'es', 'fr', 'ge', 'it', 'jp', 'pt'];
const SOURCE_LANG_FOLDER = 'es';

// Mapping from folder name to human language name for the prompt
const FOLDER_TO_LANGUAGE_NAME = {
  ch: 'Chinese',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  ge: 'German',
  it: 'Italian',
  jp: 'Japanese',
  pt: 'Portuguese',
};

// Concurrency limit for API calls
const CONCURRENCY = Number(process.env.TRANSLATE_CONCURRENCY || 5);
const limit = pLimit(CONCURRENCY);

/**
 * Utility: Recursively list directories in a path (non-dot dirs only)
 */
async function listDirectories(absoluteDirPath) {
  const entries = await fsp.readdir(absoluteDirPath, { withFileTypes: true });
  return entries
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => path.join(absoluteDirPath, d.name));
}

/**
 * Utility: Recursively list JSON files in a directory
 */
async function listJsonFiles(absoluteDirPath) {
  const stack = [absoluteDirPath];
  const jsonFiles = [];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = await fsp.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.json')) {
        jsonFiles.push(fullPath);
      }
    }
  }
  return jsonFiles;
}

/**
 * Find module directories inside src/translation (e.g., Transctions, dashboard, etc.)
 */
async function getModuleDirectories() {
  const entries = await fsp.readdir(SOURCE_DIR, { withFileTypes: true });
  return entries
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => path.join(SOURCE_DIR, d.name));
}

/**
 * Read and parse JSON file safely
 */
async function readJson(filePath) {
  const raw = await fsp.readFile(filePath, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Invalid JSON at ${filePath}: ${err.message}`);
  }
}

/**
 * Stable stringify with 2-space indent and trailing newline
 */
function stringifyJsonStable(obj) {
  return `${JSON.stringify(obj, null, 2)}\n`;
}

/**
 * Build a target language list for a given module based on folders present and canonical set
 */
async function getTargetLanguagesForModule(modulePath) {
  const entries = await fsp.readdir(modulePath, { withFileTypes: true });
  const presentLangs = new Set(
    entries
      .filter((e) => e.isDirectory() && LANGUAGE_FOLDERS.includes(e.name))
      .map((e) => e.name)
  );
  // Ensure canonical languages are included
  for (const lang of LANGUAGE_FOLDERS) presentLangs.add(lang);
  // Exclude source language (es) from targets
  presentLangs.delete(SOURCE_LANG_FOLDER);
  return Array.from(presentLangs).sort();
}

/**
 * Create Axios client for OpenAI REST API
 */
function createAxiosClient() {
//   const apiKey = process.env.OPENAI_API_KEY || process.env.openapikey;
  const apiKey = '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'
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY (or openapikey). Please export it before running.');
  }
  const instance = axios.create({
    baseURL: 'https://api.openai.com/v1',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    timeout: 120000,
  });
  return instance;
}

/**
 * Build a translation prompt for a JSON object
 */
function buildTranslationPrompt({ sourceJson, targetLanguageName }) {
  // Provide detailed, strict instructions to preserve placeholders and JSON structure.
  return [
    {
      role: 'system',
      content:
        'You are a professional localization engine. You translate only JSON values, keep the exact same JSON keys and structure. Do not add or remove keys. Preserve placeholders exactly as they appear: {name}, {{count}}, %s, :count, {0}, and any double-braced or colon-prefixed variables. Keep punctuation, capitalization style, and keep Spanish style nuances where applicable. Output ONLY valid JSON with the same keys. Do not wrap in markdown.'
    },
    {
      role: 'user',
      content:
        `Translate the following JSON values from Spanish to ${targetLanguageName}. Preserve placeholders and do not translate inside them. Return only JSON.\n\n` +
        JSON.stringify(sourceJson, null, 2)
    }
  ];
}

/**
 * Translate a single JSON object to a target language using OpenAI via Axios
 */
async function translateJsonObject({ http, sourceJson, targetFolder }) {
  const targetLanguageName = FOLDER_TO_LANGUAGE_NAME[targetFolder] || targetFolder;
  const messages = buildTranslationPrompt({ sourceJson, targetLanguageName });

  const { data } = await http.post('/chat/completions', {
    model: 'gpt-4o-mini',
    messages,
    temperature: 0.2,
  });

  const text = data?.choices?.[0]?.message?.content || '';
  if (!text) throw new Error('Empty translation response');
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    // Try to salvage by extracting the first JSON block
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const maybeJson = text.slice(start, end + 1);
      parsed = JSON.parse(maybeJson);
    } else {
      throw new Error(`Failed to parse JSON from model output: ${text}`);
    }
  }
  return parsed;
}

/**
 * Merge translation result with source keys to ensure 1:1 key coverage; preserve placeholders
 */
function reconcileTranslation(sourceObj, translatedObj) {
  if (sourceObj === null || sourceObj === undefined) return sourceObj;
  if (Array.isArray(sourceObj)) {
    return sourceObj.map((item, idx) => reconcileTranslation(item, translatedObj?.[idx]));
  }
  if (typeof sourceObj === 'object') {
    const result = {};
    for (const key of Object.keys(sourceObj)) {
      result[key] = reconcileTranslation(sourceObj[key], translatedObj ? translatedObj[key] : undefined);
    }
    return result;
  }
  // Primitive value
  const sourceVal = sourceObj;
  const translatedVal = typeof translatedObj === 'string' ? translatedObj : sourceVal;
  return translatedVal;
}

/**
 * Translate a single Spanish JSON file into all target languages
 */
async function translateFileAcrossLanguages({ http, modulePath, relativePathFromLang, zip, onTaskComplete }) {
  const esFilePath = path.join(modulePath, SOURCE_LANG_FOLDER, relativePathFromLang);
  const sourceJson = await readJson(esFilePath);

  // Add Spanish source as-is into zip
  const zipEsPath = path.join(path.relative(SOURCE_DIR, modulePath), SOURCE_LANG_FOLDER, relativePathFromLang).replace(/\\/g, '/');
  zip.file(zipEsPath, stringifyJsonStable(sourceJson));
  if (typeof onTaskComplete === 'function') onTaskComplete();

  const targets = await getTargetLanguagesForModule(modulePath);

  const tasks = targets.map((targetFolder) => limit(async () => {
    try {
      const translatedObj = await translateJsonObject({ http, sourceJson, targetFolder });
      const reconciled = reconcileTranslation(sourceJson, translatedObj);
      const zipPath = path.join(path.relative(SOURCE_DIR, modulePath), targetFolder, relativePathFromLang).replace(/\\/g, '/');
      zip.file(zipPath, stringifyJsonStable(reconciled));
    } catch (err) {
      console.error(`Translation failed for ${relativePathFromLang} → ${targetFolder}:`, err.message);
      // Fallback: include Spanish as placeholder for that language to keep structure intact
      const fallbackPath = path.join(path.relative(SOURCE_DIR, modulePath), targetFolder, relativePathFromLang).replace(/\\/g, '/');
      zip.file(fallbackPath, stringifyJsonStable(sourceJson));
    } finally {
      if (typeof onTaskComplete === 'function') onTaskComplete();
    }
  }));

  await Promise.all(tasks);
}

/**
 * For each module, find Spanish files and translate
 */
async function processModule({ http, modulePath, zip, onTaskComplete }) {
  const esDir = path.join(modulePath, SOURCE_LANG_FOLDER);
  try {
    const stat = await fsp.stat(esDir);
    if (!stat.isDirectory()) return;
  } catch {
    // Module without Spanish folder; skip
    return;
  }

  const esJsonFiles = await listJsonFiles(esDir);
  const tasks = esJsonFiles.map((absEsFile) => {
    const relativePathFromLang = path.relative(esDir, absEsFile);
    return limit(() => translateFileAcrossLanguages({ http, modulePath, relativePathFromLang, zip, onTaskComplete }));
  });
  await Promise.all(tasks);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node translate.js');
    console.log('Env: OPENAI_API_KEY or openapikey, optional TRANSLATE_CONCURRENCY');
    console.log('Output: translation_bundle.zip at project root');
    process.exit(0);
  }

  const http = createAxiosClient();

  console.log(`Scanning modules in ${SOURCE_DIR}`);
  const moduleDirs = await getModuleDirectories();
  console.log(`Found ${moduleDirs.length} module(s).`);

  // Pre-scan to compute total work units and prepare progress
  let totalTasks = 0;
  for (const moduleDir of moduleDirs) {
    const esDir = path.join(moduleDir, SOURCE_LANG_FOLDER);
    try {
      const stat = await fsp.stat(esDir);
      if (!stat.isDirectory()) continue;
    } catch {
      continue;
    }
    const esJsonFiles = await listJsonFiles(esDir);
    const targets = await getTargetLanguagesForModule(moduleDir);
    // For each Spanish file: 1 (copy ES) + targets.length translations
    totalTasks += esJsonFiles.length * (1 + targets.length);
  }

  // Simple CLI progress bar
  const startTime = Date.now();
  let completedTasks = 0;
  const barWidth = 30;
  function formatEta(completed, total, startMs) {
    if (completed === 0) return 'estimating...';
    const elapsed = (Date.now() - startMs) / 1000; // sec
    const rate = completed / Math.max(elapsed, 0.001); // tasks/sec
    const remaining = (total - completed) / Math.max(rate, 0.001);
    const minutes = Math.floor(remaining / 60);
    const seconds = Math.floor(remaining % 60);
    return `${minutes}m ${seconds}s`;
  }
  function renderProgress() {
    const pct = totalTasks === 0 ? 1 : completedTasks / totalTasks;
    const filled = Math.round(barWidth * pct);
    const empty = barWidth - filled;
    const percentStr = (pct * 100).toFixed(1).padStart(6, ' ');
    const eta = formatEta(completedTasks, totalTasks, startTime);
    const bar = `[${'#'.repeat(filled)}${'-'.repeat(empty)}] ${percentStr}% (${completedTasks}/${totalTasks}) ETA: ${eta}`;
    if (process.stdout.isTTY) {
      process.stdout.write(`\r${bar}`);
    } else {
      // Fallback for non-TTY environments
      if (completedTasks === 0 || completedTasks === totalTasks || completedTasks % 50 === 0) {
        console.log(bar);
      }
    }
  }
  function onTaskComplete() {
    completedTasks += 1;
    renderProgress();
  }

  const zip = new JSZip();

  // Include empty directories for structure consistency (optional)
  for (const moduleDir of moduleDirs) {
    const moduleRel = path.relative(SOURCE_DIR, moduleDir).replace(/\\/g, '/');
    for (const lang of LANGUAGE_FOLDERS) {
      zip.folder(path.join(moduleRel, lang).replace(/\\/g, '/'));
    }
  }

  // Start progress display
  renderProgress();

  for (let i = 0; i < moduleDirs.length; i++) {
    const moduleDir = moduleDirs[i];
    const moduleName = path.relative(SOURCE_DIR, moduleDir) || path.basename(moduleDir);
    console.log(`\nProcessing module ${i + 1}/${moduleDirs.length}: ${moduleName}`);
    await processModule({ http, modulePath: moduleDir, zip, onTaskComplete });
  }

  // Ensure we end at 100%
  if (completedTasks < totalTasks) {
    completedTasks = totalTasks;
    renderProgress();
  }
  if (process.stdout.isTTY) process.stdout.write('\n');

  console.log('Generating ZIP...');
  const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  await fsp.writeFile(OUTPUT_ZIP_PATH, buffer);
  console.log(`Done. Wrote: ${OUTPUT_ZIP_PATH}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
}


