const fs = require("fs");
const path = require("path");

const SRC_DIR = path.join(__dirname, "src"); // carpeta raíz de tu código

// Leer todos los archivos con extensiones que quieras
function getFiles(dir, exts, list = []) {
  fs.readdirSync(dir).forEach(file => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      getFiles(full, exts, list);
    } else if (exts.includes(path.extname(file))) {
      list.push(full);
    }
  });
  return list;
}

// Clasificar imports
function classifyImport(imp) {
  if (/^react/.test(imp) || /^[a-zA-Z]/.test(imp)) return 1; // librerías externas
  if (/\.(css|scss)$/.test(imp)) return 2; // estilos
  if (/\.(svg|png|jpg|jpeg)$/.test(imp)) return 3; // imágenes
  if (/\.(jsx|js)?$/.test(imp) || /\/[A-Z][A-Za-z0-9]*$/.test(imp)) return 4; // componentes
  if (/actions?/.test(imp) || /slices?/.test(imp)) return 5; // actions/slices
  return 99; // desconocidos al final
}

// Ordenar imports y reescribir
function processFile(file) {
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");

  const imports = [];
  let restCodeIndex = 0;

  // Separar imports y resto del código
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*import /.test(line)) {
      imports.push(line);
    } else if (line.trim() !== "" && !line.startsWith("//")) {
      restCodeIndex = i;
      break;
    }
  }

  if (imports.length === 0) return; // no hay imports

  // Clasificar y ordenar
  imports.sort((a, b) => {
    const matchA = a.match(/['"](.*)['"]/);
    const matchB = b.match(/['"](.*)['"]/);
    const groupA = matchA ? classifyImport(matchA[1]) : 99;
    const groupB = matchB ? classifyImport(matchB[1]) : 99;
    if (groupA === groupB) return a.localeCompare(b);
    return groupA - groupB;
  });

  // Reescribir archivo
  const newContent = [...imports, "", ...lines.slice(restCodeIndex)].join("\n");
  fs.writeFileSync(file, newContent, "utf8");
}

// Procesar todos los archivos
const files = getFiles(SRC_DIR, [".jsx", ".js"]);
files.forEach(file => processFile(file));

console.log("✅ Todos los imports han sido ordenados.");
