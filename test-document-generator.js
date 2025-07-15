// Script de prueba para el Generador de Documentos HTML
// Este archivo demuestra cómo funciona el sistema de generación de documentos

// Simulación de las funciones HTML disponibles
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

// Ejemplo 1: Documento técnico simple
console.log('=== EJEMPLO 1: Documento Técnico Simple ===')
const technicalDoc = (function() {
  const { title1, title2, paragraph, ul, section } = htmlFunctions;
  
  return title1("Guía de Instalación de Node.js", "main-title") +
    section(
      title2("Requisitos Previos", "prerequisites-title") +
      paragraph("Antes de instalar Node.js, asegúrese de tener:", "prerequisites-intro") +
      ul([
        "Sistema operativo compatible (Windows, macOS, Linux)",
        "Acceso de administrador",
        "Conexión a internet para descargar el instalador"
      ], "prerequisites-list")
    , "prerequisites-section") +
    section(
      title2("Pasos de Instalación", "installation-title") +
      paragraph("Siga estos pasos para instalar Node.js:", "installation-intro") +
      ul([
        "Descargue el instalador desde nodejs.org",
        "Ejecute el archivo .msi (Windows) o .pkg (macOS)",
        "Siga las instrucciones del asistente de instalación",
        "Verifique la instalación ejecutando 'node --version'"
      ], "installation-steps")
    , "installation-section");
})();

console.log(technicalDoc);

// Ejemplo 2: Documento con tabla
console.log('\n=== EJEMPLO 2: Documento con Tabla ===')
const tableDoc = (function() {
  const { title1, title2, paragraph, table, section } = htmlFunctions;
  
  return title1("Configuración de Base de Datos", "main-title") +
    section(
      title2("Parámetros de Configuración", "config-title") +
      paragraph("A continuación se muestran los parámetros principales:", "config-intro") +
      table(
        ["Parámetro", "Valor", "Descripción"],
        [
          ["max_connections", "100", "Número máximo de conexiones simultáneas"],
          ["shared_buffers", "256MB", "Memoria compartida para el servidor"],
          ["effective_cache_size", "1GB", "Tamaño efectivo de la caché del sistema"],
          ["work_mem", "4MB", "Memoria de trabajo por operación"]
        ]
      , "config-table")
    , "config-section");
})();

console.log(tableDoc);

// Ejemplo 3: Formulario de contacto
console.log('\n=== EJEMPLO 3: Formulario de Contacto ===')
const contactForm = (function() {
  const { title1, form, div, label, input, textarea, button } = htmlFunctions;
  
  return title1("Formulario de Contacto", "contact-title") +
    form(
      div(
        label("Nombre:", "name-label") +
        input("text", "name", "Ingrese su nombre completo", "", "name-input")
      , "name-field") +
      div(
        label("Email:", "email-label") +
        input("email", "email", "Ingrese su dirección de email", "", "email-input")
      , "email-field") +
      div(
        label("Asunto:", "subject-label") +
        input("text", "subject", "Ingrese el asunto del mensaje", "", "subject-input")
      , "subject-field") +
      div(
        label("Mensaje:", "message-label") +
        textarea("message", "Escriba su mensaje aquí...", 5, 50, "message-textarea")
      , "message-field") +
      button("Enviar Mensaje", "submit", "submit-button")
    , "/contact", "post", "contact-form");
})();

console.log(contactForm);

// Ejemplo 4: Documento con navegación
console.log('\n=== EJEMPLO 4: Documento con Navegación ===')
const navDoc = (function() {
  const { nav, ul, a, main, section, title1, paragraph } = htmlFunctions;
  
  return nav(
    ul([
      a("Inicio", "#home"),
      a("Servicios", "#services"),
      a("Acerca de", "#about"),
      a("Contacto", "#contact")
    ], "nav-list")
  , "main-navigation") +
  main(
    section(
      title1("Bienvenidos a Nuestra Empresa", "welcome-title") +
      paragraph("Somos una empresa líder en soluciones tecnológicas innovadoras.", "welcome-content")
    , "welcome-section")
  , "main-content");
})();

console.log(navDoc);

// Ejemplo 5: Simulación de edición de documento
console.log('\n=== EJEMPLO 5: Simulación de Edición ===')

// Documento original
const originalDoc = (function() {
  const { title1, title2, paragraph, ul, section } = htmlFunctions;
  
  return title1("Manual de Usuario", "main-title") +
    section(
      title2("Introducción", "intro-title") +
      paragraph("Este manual le ayudará a utilizar nuestro software.", "intro-content")
    , "intro-section") +
    section(
      title2("Características", "features-title") +
      ul([
        "Interfaz intuitiva",
        "Funciones avanzadas",
        "Soporte técnico"
      ], "features-list")
    , "features-section");
})();

console.log('Documento Original:');
console.log(originalDoc);

// Documento editado (agregando nueva sección)
const editedDoc = (function() {
  const { title1, title2, paragraph, ul, section } = htmlFunctions;
  
  return title1("Manual de Usuario", "main-title") +
    section(
      title2("Introducción", "intro-title") +
      paragraph("Este manual le ayudará a utilizar nuestro software.", "intro-content")
    , "intro-section") +
    section(
      title2("Características", "features-title") +
      ul([
        "Interfaz intuitiva",
        "Funciones avanzadas",
        "Soporte técnico"
      ], "features-list")
    , "features-section") +
    section(
      title2("Instalación", "installation-title") +
      paragraph("Siga estos pasos para instalar el software:", "installation-content") +
      ul([
        "Descargue el instalador",
        "Ejecute el archivo",
        "Siga las instrucciones",
        "Complete la instalación"
      ], "installation-steps")
    , "installation-section");
})();

console.log('\nDocumento Editado (con nueva sección):');
console.log(editedDoc);

// Función para extraer identificadores únicos del HTML
function extractIds(html) {
  const idRegex = /id="([^"]+)"/g;
  const ids = [];
  let match;
  
  while ((match = idRegex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  
  return ids;
}

console.log('\n=== IDENTIFICADORES ÚNICOS EN LOS DOCUMENTOS ===');
console.log('Documento Técnico IDs:', extractIds(technicalDoc));
console.log('Documento con Tabla IDs:', extractIds(tableDoc));
console.log('Formulario de Contacto IDs:', extractIds(contactForm));
console.log('Documento con Navegación IDs:', extractIds(navDoc));
console.log('Documento Original IDs:', extractIds(originalDoc));
console.log('Documento Editado IDs:', extractIds(editedDoc));

console.log('\n=== RESUMEN ===');
console.log('El sistema de generación de documentos HTML permite:');
console.log('1. Crear documentos con estructura HTML válida');
console.log('2. Asignar identificadores únicos a cada elemento');
console.log('3. Editar documentos existentes manteniendo la estructura');
console.log('4. Agregar o eliminar secciones específicas');
console.log('5. Generar diferentes tipos de contenido (técnico, formularios, etc.)');

module.exports = {
  htmlFunctions,
  technicalDoc,
  tableDoc,
  contactForm,
  navDoc,
  originalDoc,
  editedDoc,
  extractIds
}; 