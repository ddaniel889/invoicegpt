#!/bin/bash

ROOT_DIR="$1"   # ruta donde buscar iconos
SRC_DIR="$2"    # ruta donde buscar referencias en código

if [ -z "$ROOT_DIR" ] || [ -z "$SRC_DIR" ]; then
  echo "Uso: $0 <directorio_iconos> <directorio_codigo>"
  exit 1
fi

find "$ROOT_DIR" -type f \( -iname "*.svg" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" \) | while read -r icon; do
  name=$(basename "$icon")
  if ! grep -qr "$name" "$SRC_DIR"; then
    echo "🗑️ No usado, borrando: $icon"
    # rm -f "$icon"
  fi
done
