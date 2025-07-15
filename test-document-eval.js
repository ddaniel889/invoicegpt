// Script de prueba para verificar la función eval con funciones HTML

// Simulación de las funciones HTML disponibles (igual que en gpt-meet.js)
const htmlFunctions = {
  title1: (text, id = null) => `<h1${id ? ` id="${id}"` : ''}>${text}</h1>`,
  title2: (text, id = null) => `<h2${id ? ` id="${id}"` : ''}>${text}</h2>`,
  title3: (text, id = null) => `<h3${id ? ` id="${id}"` : ''}>${text}</h3>`,
  title4: (text, id = null) => `<h4${id ? ` id="${id}"` : ''}>${text}</h4>`,
  title5: (text, id = null) => `<h5${id ? ` id="${id}"` : ''}>${text}</h5>`,
  title6: (text, id = null) => `<h6${id ? ` id="${id}"` : ''}>${text}</h6>`,
  paragraph: (text, id = null) => `<p${id ? ` id="${id}"` : ''}>${text}</p>`,
  strong: (text) => `<strong>${text}</strong>`,
  em: (text) => `<em>${text}</em>`,
  code: (text) => `<code>${text}</code>`,
  pre: (text) => `<pre>${text}</pre>`,
  blockquote: (text) => `<blockquote>${text}</blockquote>`,
  ul: (items, id = null) => `<ul${id ? ` id="${id}"` : ''}>${items.map(item => `<li>${item}</li>`).join('')}</ul>`,
  ol: (items, id = null) => `<ol${id ? ` id="${id}"` : ''}>${items.map(item => `<li>${item}</li>`).join('')}</ol>`,
  li: (text) => `<li>${text}</li>`,
  a: (text, href) => `<a href="${href}">${text}</a>`,
  img: (src, alt) => `<img src="${src}" alt="${alt}">`,
  div: (content, id = null) => `<div${id ? ` id="${id}"` : ''}>${content}</div>`,
  span: (text) => `<span>${text}</span>`,
  section: (content, id = null) => `<section${id ? ` id="${id}"` : ''}>${content}</section>`,
  article: (content, id = null) => `<article${id ? ` id="${id}"` : ''}>${content}</article>`,
  aside: (content, id = null) => `<aside${id ? ` id="${id}"` : ''}>${content}</aside>`,
  header: (content, id = null) => `<header${id ? ` id="${id}"` : ''}>${content}</header>`,
  footer: (content, id = null) => `<footer${id ? ` id="${id}"` : ''}>${content}</footer>`,
  nav: (content, id = null) => `<nav${id ? ` id="${id}"` : ''}>${content}</nav>`,
  main: (content, id = null) => `<main${id ? ` id="${id}"` : ''}>${content}</main>`,
  table: (headers, rows, id = null) => {
    const headerRow = `<tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`
    const dataRows = rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')
    return `<table${id ? ` id="${id}"` : ''}><thead>${headerRow}</thead><tbody>${dataRows}</tbody></table>`
  },
  hr: () => '<hr>',
  br: () => '<br>',
  form: (content, action = '', method = 'post') => `<form action="${action}" method="${method}">${content}</form>`,
  input: (type, name, placeholder = '', value = '') => `<input type="${type}" name="${name}" placeholder="${placeholder}" value="${value}">`,
  textarea: (name, placeholder = '', rows = 4, cols = 50) => `<textarea name="${name}" placeholder="${placeholder}" rows="${rows}" cols="${cols}"></textarea>`,
  button: (text, type = 'button') => `<button type="${type}">${text}</button>`,
  label: (text, forAttr = '') => `<label${forAttr ? ` for="${forAttr}"` : ''}>${text}</label>`,
  select: (options, name) => `<select name="${name}">${options.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('')}</select>`,
  option: (text, value) => `<option value="${value}">${text}</option>`
}

// Código JavaScript generado por el modelo (simulación)
const documentCode = `
title1("Documento Profesional", "main-title") +
section(
  title2("Introducción", "intro-title") +
  paragraph("Este es un documento de ejemplo generado por el sistema.", "intro-content")
, "intro-section") +
section(
  title2("Características", "features-title") +
  ul([
    "Funcionalidad completa",
    "Identificadores únicos",
    "Estructura HTML válida"
  ], "features-list")
, "features-section")
`

console.log('=== PRUEBA DE FUNCIÓN EVAL ===')
console.log('Código a ejecutar:')
console.log(documentCode)

try {
  // Método 1: Función eval con contexto (como está ahora en el código)
  console.log('\n--- Método 1: Función eval con contexto ---')
  const generatedHtml1 = (function() { 
    const { title1, title2, title3, title4, title5, title6, paragraph, strong, em, code, pre, blockquote, ul, ol, li, a, img, div, span, section, article, aside, header, footer, nav, main, table, hr, br, form, input, textarea, button, label, select, option } = htmlFunctions;
    return eval(documentCode);
  })()
  
  console.log('HTML generado (Método 1):')
  console.log(generatedHtml1)
  console.log('✅ Método 1 funciona correctamente')

} catch (error) {
  console.log('❌ Error en Método 1:', error.message)
}

try {
  // Método 2: Función eval directa (método anterior que fallaba)
  console.log('\n--- Método 2: Función eval directa (método anterior) ---')
  const generatedHtml2 = eval(`(function() { 
    const { ${Object.keys(htmlFunctions).join(', ')} } = htmlFunctions;
    return ${documentCode};
  })()`)
  
  console.log('HTML generado (Método 2):')
  console.log(generatedHtml2)
  console.log('✅ Método 2 también funciona')

} catch (error) {
  console.log('❌ Error en Método 2:', error.message)
}

try {
  // Método 3: Función con parámetros explícitos
  console.log('\n--- Método 3: Función con parámetros explícitos ---')
  const generatedHtml3 = (function() { 
    const title1 = htmlFunctions.title1;
    const title2 = htmlFunctions.title2;
    const paragraph = htmlFunctions.paragraph;
    const ul = htmlFunctions.ul;
    const section = htmlFunctions.section;
    return eval(documentCode);
  })()
  
  console.log('HTML generado (Método 3):')
  console.log(generatedHtml3)
  console.log('✅ Método 3 funciona correctamente')

} catch (error) {
  console.log('❌ Error en Método 3:', error.message)
}

// Verificar que el HTML generado es válido
console.log('\n=== VERIFICACIÓN DE HTML ===')
const testHtml = (function() { 
  const { title1, title2, paragraph, ul, section } = htmlFunctions;
  return eval(documentCode);
})()

console.log('HTML final generado:')
console.log(testHtml)

// Extraer identificadores únicos
const idRegex = /id="([^"]+)"/g;
const ids = [];
let match;
while ((match = idRegex.exec(testHtml)) !== null) {
  ids.push(match[1]);
}

console.log('\nIdentificadores únicos encontrados:', ids)
console.log('✅ Sistema funcionando correctamente')

module.exports = {
  htmlFunctions,
  documentCode,
  testHtml
}; 