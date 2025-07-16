#!/bin/bash

echo "🔎 Buscando archivos NO utilizados en el proyecto React..."
echo "----------------------------------------------------------"

# Carpetas que vamos a escanear
SRC_DIR="./src"

# Tipos de archivos a verificar
EXTENSIONS=("js" "jsx" "ts" "tsx" "css" "scss" "svg")

# Limpiar archivos anteriores
rm -f all-files.txt used-files.txt referenced-files.txt unused-files.txt

# Paso 1: Listar todos los archivos con esas extensiones
echo "📁 Paso 1: Listando todos los archivos..."
for ext in "${EXTENSIONS[@]}"; do
  find "$SRC_DIR" -name "*.${ext}" >> all-files.txt
done

# Paso 2: Buscar referencias a esos archivos en todo el proyecto
echo "🔍 Paso 2: Buscando archivos que sí están siendo importados..."
for ext in "${EXTENSIONS[@]}"; do
  grep -r -E "[\"'].*\.${ext}[\"']" "$SRC_DIR" | grep -v all-files.txt >> used-files.txt
done

# Paso 3: Extraer solo las rutas referenciadas (sin duplicados)
echo "🧠 Paso 3: Extrayendo rutas referenciadas..."
grep -oE "[^\"']+\.(js|jsx|ts|tsx|css|scss|svg)" used-files.txt | sort | uniq > referenced-files.txt

# Paso 4: Normalizar las rutas absolutas
echo "🧾 Paso 4: Normalizando rutas..."
# Convertir rutas relativas de import a rutas reales en disco
# Este paso es simple y puede mejorarse con alias (@components, etc.)
> resolved-referenced.txt
while read -r line; do
  matches=$(find "$SRC_DIR" -path "*$line")
  if [[ -n "$matches" ]]; then
    echo "$matches" >> resolved-referenced.txt
  fi
done < referenced-files.txt

sort all-files.txt > sorted-all.txt
sort resolved-referenced.txt | uniq > sorted-used.txt

# Paso 5: Comparar
echo "🚨 Paso 5: Comparando para encontrar archivos no usados..."
comm -23 sorted-all.txt sorted-used.txt > unused-files.txt

echo "✅ ¡Hecho!"
echo "----------------------------------------------------------"
echo "📄 Archivos potencialmente NO usados:"
cat unused-files.txt
echo "----------------------------------------------------------"
echo "📂 También guardado en: unused-files.txt"
