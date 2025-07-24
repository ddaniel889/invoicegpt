const axios = require("axios");
const { extractCodeBlocks, connectDB } = require("../automate/utils");
const { sendTextData } = require("../processChat.js");


const meetEditItem = async ({
    res,
    prompt,
    type,
    conf
}) => {
    try {
        const type = json_response?.type.split('-')[1]

        // Manejo especial para documentos HTML
        if (type === 'docs') {
          console.log('edit-docs - Editing HTML document')

          try {
            const dbDocs = await connectDB(`db_${id}_docs`)
            const result = await dbDocs.find({
              selector: {
                _id: isRAG[0].id
              },
              limit: 1
            })

            if (result.docs.length === 0) {
              await sendTextData({
                res,
                text: `No se encontró el documento #${isRAG[0].id}`,
                type: 'text',
                conf: {
                  userId: id,
                  agentId: agentId,
                  chatId: chatId
                }
              })

              resolve({
                success: false,
                text: 'Documento no encontrado'
              })
              return false
            }

            const existingDoc = result.docs[0]
            const existingDocId = existingDoc._id
            const existingHtml = existingDoc.html || ''
            const existingCode = existingDoc.code || ''

            // Construir el prompt para editar el documento
            let documentPrompt = `
Eres un asistente especializado en la creación y edición de documentos profesionales con múltiples páginas utilizando un conjunto de funciones HTML predefinidas.

## Funciones HTML Disponibles

### Estructura de Páginas
- page(content, pageNumber, title) - Crea una página completa con numeración
- pageHeader(title, subtitle) - Encabezado de página
- pageFooter(pageNumber, totalPages) - Pie de página con numeración
- pageBreak() - Separador de páginas

### Títulos y Encabezados
- title1(text, id) - Título principal H1
- title2(text, id) - Subtítulo H2  
- title3(text, id) - Subtítulo H3
- title4(text, id) - Subtítulo H4
- title5(text, id) - Subtítulo H5
- title6(text, id) - Subtítulo H6

### Contenido de Texto
- paragraph(text, id) - Párrafos de texto
- strong(text) - Texto en negrita
- em(text) - Texto en cursiva
- code(text) - Código inline
- pre(text) - Bloques de código
- blockquote(text) - Citas destacadas

### Listas
- ul(items, id) - Listas no numeradas
- ol(items, id) - Listas numeradas
- li(text) - Elementos de lista individuales

### Enlaces e Imágenes
- a(text, href) - Enlaces
- img(src, alt) - Imágenes

### Contenedores y Estructura
- div(content, id) - Contenedores div
- span(text) - Elementos span
- section(content, id) - Secciones
- article(content, id) - Artículos
- aside(content, id) - Contenido lateral
- header(content, id) - Encabezados
- footer(content, id) - Pie de página
- nav(content, id) - Navegación
- main(content, id) - Contenido principal

### Tablas
- table(headers, rows, id) - Tablas con encabezados y filas

### Elementos de Separación
- hr() - Líneas horizontales
- br() - Saltos de línea

### Formularios
- form(content, action, method) - Formularios
- input(type, name, placeholder, value) - Campos de entrada
- textarea(name, placeholder, rows, cols) - Áreas de texto
- button(text, type) - Botones
- label(text, forAttr) - Etiquetas
- select(options, name) - Listas desplegables
- option(text, value) - Opciones de selección

## Documento Existente para Editar

ID del documento: ${existingDocId}

Código JavaScript actual del documento:
\`\`\`javascript
${existingCode}
\`\`\`

HTML actual del documento:
${existingHtml}

## Solicitud de Edición del Usuario

${prompt}

## Instrucciones para la Edición

1. **Mantén los identificadores existentes** cuando sea posible para preservar la estructura
2. **Solo modifica las secciones** que el usuario solicite cambiar
3. **Preserva la estructura general** del documento
4. **Agrega nuevos identificadores únicos** para elementos nuevos
5. **Todo el contenido debe estar dentro de secciones** con IDs únicos
6. **Si el usuario quiere eliminar un campo**, usa el parámetro removeField en el JSON de respuesta
7. **Si el usuario quiere eliminar todo el documento**, devuelve type: "delete-docs"

## Respuesta Requerida

Devuelve ÚNICAMENTE el código JavaScript que genera el HTML del documento editado, sin bloques de código markdown, sin texto adicional ni explicaciones.

Ejemplo de respuesta:
section(
  title1("Título del Documento", "main-title") +
  section(
    paragraph("Contenido del documento", "main-content")
  , "content-section")
, "main-section")
`

            // Llamar a OpenAI para editar el documento
            const documentResponse = await axios.post("https://api.openai.com/v1/chat/completions", {
              model: "gpt-4o-mini",
              temperature: 0.7,
              max_tokens: 4000,
              messages: [{
                role: 'user',
                content: documentPrompt
              }]
            }, {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              }
            });

            const generatedCode = documentResponse.data.choices[0].message.content
            console.log('Generated edited document code:', generatedCode)

            // El código ya viene sin bloques markdown, usarlo directamente
            const documentCode = generatedCode.trim()

            // Verificar si el usuario quiere eliminar el documento
            if (documentCode.toLowerCase().includes('delete-docs') || json_response?.data?.removeField === 'all') {
              await dbDocs.destroy(existingDoc._id, existingDoc._rev)

              await sendTextData({
                res,
                text: `Documento #${existingDocId} eliminado correctamente`,
                type: 'text',
                conf: {
                  userId: id,
                  agentId: agentId,
                  chatId: chatId
                }
              })

              resolve({
                success: true,
                text: 'Documento eliminado correctamente'
              })
              return false
            }

            // Ejecutar el código JavaScript para generar el HTML
            const htmlFunctions = {
              // Nuevas funciones para páginas
              page: (content, pageNumber, title) => `
                <div class="page" id="page-${pageNumber}" data-page="${pageNumber}" data-title="${title}">
                  <div class="page-content">
                    ${content}
                  </div>
                  
                </div>
              `,
              pageHeader: (title, subtitle) => `
                <section id="page-header-${uuidv4()}" class="page-header">
                  <h1 class="document-title">${title}</h1>
                  ${subtitle ? `<h2 class="document-subtitle">${subtitle}</h2>` : ''}
                  <hr class="header-divider">
                </section>
              `,
              pageFooter: (pageNumber, totalPages) => `
                <section id="page-footer-${uuidv4()}" class="page-footer">
                  <hr class="footer-divider">
                  <div class="footer-content">
                    <span class="page-number">Página ${pageNumber} de ${totalPages}</span>
                    <span class="document-date">${new Date().toLocaleDateString()}</span>
                  </div>
                </section>
              `,
              pageBreak: () => '<section id="page-break-' + uuidv4() + '" class="page-break"></section>',

              // Funciones HTML existentes - todas envueltas en secciones con uuidv4
              title1: (text, id = null) => `<section id="${id || 'title1-' + uuidv4()}"><h1>${text}</h1></section>`,
              title2: (text, id = null) => `<section id="${id || 'title2-' + uuidv4()}"><h2>${text}</h2></section>`,
              title3: (text, id = null) => `<section id="${id || 'title3-' + uuidv4()}"><h3>${text}</h3></section>`,
              title4: (text, id = null) => `<section id="${id || 'title4-' + uuidv4()}"><h4>${text}</h4></section>`,
              title5: (text, id = null) => `<section id="${id || 'title5-' + uuidv4()}"><h5>${text}</h5></section>`,
              title6: (text, id = null) => `<section id="${id || 'title6-' + uuidv4()}"><h6>${text}</h6></section>`,
              paragraph: (text, id = null) => `<section id="${id || 'paragraph-' + uuidv4()}"><p>${text}</p></section>`,
              strong: (text) => `<section id="strong-' + uuidv4() + '"><strong>${text}</strong></section>`,
              em: (text) => `<section id="em-' + uuidv4() + '"><em>${text}</em></section>`,
              code: (text) => `<section id="code-' + uuidv4() + '"><code>${text}</code></section>`,
              pre: (text) => `<section id="pre-' + uuidv4() + '"><pre>${text}</pre></section>`,
              blockquote: (text) => `<section id="blockquote-' + uuidv4() + '"><blockquote>${text}</blockquote></section>`,
              ul: (items, id = null) => `<section id="${id || 'ul-' + uuidv4()}"><ul>${items.map(item => `<li>${item}</li>`).join('')}</ul></section>`,
              ol: (items, id = null) => `<section id="${id || 'ol-' + uuidv4()}"><ol>${items.map(item => `<li>${item}</li>`).join('')}</ol></section>`,
              li: (text) => `<section id="li-' + uuidv4() + '"><li>${text}</li></section>`,
              a: (text, href) => `<section id="a-' + uuidv4() + '"><a href="${href}">${text}</a></section>`,
              img: (src, alt) => `<section id="img-' + uuidv4() + '"><img src="${src}" alt="${alt}"></section>`,
              div: (content, id = null) => `<section id="${id || 'div-' + uuidv4()}"><div>${content}</div></section>`,
              span: (text) => `<section id="span-' + uuidv4() + '"><span>${text}</span></section>`,
              section: (content, id = null) => `<section id="${id || 'section-' + uuidv4()}">${content}</section>`,
              article: (content, id = null) => `<section id="${id || 'article-' + uuidv4()}"><article>${content}</article></section>`,
              aside: (content, id = null) => `<section id="${id || 'aside-' + uuidv4()}"><aside>${content}</aside></section>`,
              header: (content, id = null) => `<section id="${id || 'header-' + uuidv4()}"><header>${content}</header></section>`,
              footer: (content, id = null) => `<section id="${id || 'footer-' + uuidv4()}"><footer>${content}</footer></section>`,
              nav: (content, id = null) => `<section id="${id || 'nav-' + uuidv4()}"><nav>${content}</nav></section>`,
              main: (content, id = null) => `<section id="${id || 'main-' + uuidv4()}"><main>${content}</main></section>`,
              table: (headers, rows, id = null) => {
                const headerRow = `<tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`
                const dataRows = rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')
                return `<section id="${id || 'table-' + uuidv4()}"><table><thead>${headerRow}</thead><tbody>${dataRows}</tbody></table></section>`
              },
              hr: () => '<section id="hr-' + uuidv4() + '"><hr></section>',
              br: () => '<section id="br-' + uuidv4() + '"><br></section>',
              form: (content, action = '', method = 'post') => `<section id="form-' + uuidv4() + '"><form action="${action}" method="${method}">${content}</form></section>`,
              input: (type, name, placeholder = '', value = '') => `<section id="input-' + uuidv4() + '"><input type="${type}" name="${name}" placeholder="${placeholder}" value="${value}"></section>`,
              textarea: (name, placeholder = '', rows = 4, cols = 50) => `<section id="textarea-' + uuidv4() + '"><textarea name="${name}" placeholder="${placeholder}" rows="${rows}" cols="${cols}"></textarea></section>`,
              button: (text, type = 'button') => `<section id="button-' + uuidv4() + '"><button type="${type}">${text}</button></section>`,
              label: (text, forAttr = '') => `<section id="label-' + uuidv4() + '"><label${forAttr ? ` for="${forAttr}"` : ''}>${text}</label></section>`,
              select: (options, name) => `<section id="select-' + uuidv4() + '"><select name="${name}">${options.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join('')}</select></section>`,
              option: (text, value) => `<section id="option-' + uuidv4() + '"><option value="${value}">${text}</option></section>`
            }

            // Ejecutar el código del documento de manera segura
            const generatedHtml = (function () {
              const { page, pageHeader, pageFooter, pageBreak, title1, title2, title3, title4, title5, title6, paragraph, strong, em, code, pre, blockquote, ul, ol, li, a, img, div, span, section, article, aside, header, footer, nav, main, table, hr, br, form, input, textarea, button, label, select, option } = htmlFunctions;
              return eval(documentCode);
            })()

            console.log('Generated edited HTML:', generatedHtml)

            // Agregar CSS y JavaScript para la navegación de páginas (mismo que en creación)
            // const pageStyles = `
            //   <style>
            //     .document-container {
            //       max-width: 800px;
            //       margin: 0 auto;
            //       font-family: 'Arial', sans-serif;
            //       line-height: 1.6;
            //     }

            //     .page {
            //       background: white;
            //       margin: 20px 0;
            //       padding: 40px;
            //       border: 1px solid #ddd;
            //       border-radius: 8px;
            //       box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            //       min-height: 800px;
            //       position: relative;
            //     }

            //     .page-content {
            //       margin-bottom: 60px;
            //     }

            //     .page-header {
            //       text-align: center;
            //       margin-bottom: 30px;
            //       border-bottom: 2px solid #333;
            //       padding-bottom: 20px;
            //     }

            //     .document-title {
            //       color: #2c3e50;
            //       margin: 0 0 10px 0;
            //       font-size: 2.5em;
            //     }

            //     .document-subtitle {
            //       color: #7f8c8d;
            //       margin: 0;
            //       font-size: 1.2em;
            //       font-weight: normal;
            //     }

            //     .header-divider {
            //       border: none;
            //       height: 2px;
            //       background: linear-gradient(to right, #3498db, #2ecc71);
            //       margin: 20px 0;
            //     }

            //     .page-footer {
            //       position: absolute;
            //       bottom: 20px;
            //       left: 40px;
            //       right: 40px;
            //     }

            //     .footer-divider {
            //       border: none;
            //       height: 1px;
            //       background: #bdc3c7;
            //       margin-bottom: 15px;
            //     }

            //     .footer-content {
            //       display: flex;
            //       justify-content: space-between;
            //       font-size: 0.9em;
            //       color: #7f8c8d;
            //     }

            //     .page-navigation {
            //       display: flex;
            //       justify-content: space-between;
            //       align-items: center;
            //       margin-top: 20px;
            //       padding: 15px;
            //       background: #f8f9fa;
            //       border-radius: 5px;
            //     }

            //     .nav-btn {
            //       background: #3498db;
            //       color: white;
            //       border: none;
            //       padding: 8px 16px;
            //       border-radius: 4px;
            //       cursor: pointer;
            //       font-size: 0.9em;
            //       transition: background 0.3s;
            //     }

            //     .nav-btn:hover {
            //       background: #2980b9;
            //     }

            //     .nav-btn:disabled {
            //       background: #bdc3c7;
            //       cursor: not-allowed;
            //     }

            //     .page-indicator {
            //       font-weight: bold;
            //       color: #2c3e50;
            //     }

            //     .page-break {
            //       page-break-after: always;
            //       height: 0;
            //       margin: 0;
            //       border: 0;
            //     }

            //     h1, h2, h3, h4, h5, h6 {
            //       color: #2c3e50;
            //       margin-top: 25px;
            //       margin-bottom: 15px;
            //     }

            //     p {
            //       margin-bottom: 15px;
            //       text-align: justify;
            //     }

            //     table {
            //       width: 100%;
            //       border-collapse: collapse;
            //       margin: 20px 0;
            //     }

            //     th, td {
            //       border: 1px solid #ddd;
            //       padding: 12px;
            //       text-align: left;
            //     }

            //     th {
            //       background-color: #f8f9fa;
            //       font-weight: bold;
            //     }

            //     ul, ol {
            //       margin: 15px 0;
            //       padding-left: 30px;
            //     }

            //     li {
            //       margin-bottom: 8px;
            //     }

            //     blockquote {
            //       border-left: 4px solid #3498db;
            //       margin: 20px 0;
            //       padding: 15px 20px;
            //       background: #f8f9fa;
            //       font-style: italic;
            //     }

            //     code {
            //       background: #f1f2f6;
            //       padding: 2px 6px;
            //       border-radius: 3px;
            //       font-family: 'Courier New', monospace;
            //     }

            //     pre {
            //       background: #2c3e50;
            //       color: #ecf0f1;
            //       padding: 15px;
            //       border-radius: 5px;
            //       overflow-x: auto;
            //     }
            //   </style>
            // `

            const pageStyles = ``
            // const pageScript = `
            //   <script>
            //     function goToPage(pageNumber) {
            //       const pages = document.querySelectorAll('.page');
            //       const targetPage = document.querySelector(\`[data-page="\${pageNumber}"]\`);

            //       if (targetPage) {
            //         pages.forEach(page => page.style.display = 'none');
            //         targetPage.style.display = 'block';

            //         // Actualizar botones de navegación
            //         updateNavigation(pageNumber, pages.length);
            //       }
            //     }

            //     function updateNavigation(currentPage, totalPages) {
            //       const prevBtn = document.querySelector('.prev-btn');
            //       const nextBtn = document.querySelector('.next-btn');

            //       if (prevBtn) {
            //         prevBtn.disabled = currentPage <= 1;
            //         prevBtn.onclick = () => goToPage(currentPage - 1);
            //       }

            //       if (nextBtn) {
            //         nextBtn.disabled = currentPage >= totalPages;
            //         nextBtn.onclick = () => goToPage(currentPage + 1);
            //       }
            //     }

            //     // Inicializar navegación
            //     document.addEventListener('DOMContentLoaded', function() {
            //       const pages = document.querySelectorAll('.page');
            //       if (pages.length > 0) {
            //         // Mostrar solo la primera página inicialmente
            //         pages.forEach((page, index) => {
            //           page.style.display = index === 0 ? 'block' : 'none';
            //         });

            //         updateNavigation(1, pages.length);
            //       }
            //     });
            //   </script>
            // `

            // Combinar HTML generado con estilos y scripts

            const pageScript = ``

            const completeHtml = pageStyles + '<div class="document-container">' + generatedHtml + '</div>' + pageScript

            // Actualizar el documento en la base de datos
            const updatedDocData = {
              ...existingDoc,
              html: completeHtml,
              code: documentCode,
              prompt: prompt,
              data: json_response.data || {},
              updatedAt: new Date().toISOString(),
            }

            await dbDocs.insert(updatedDocData)

            // Enviar respuesta al frontend
            await sendTextData({
              res,
              data: {
                id: updatedDocData._id,
                html: generatedHtml,
                code: documentCode,
                status: 200,
                message: 'Documento editado correctamente'
              },
              type: 'doc',
              conf: {
                userId: id,
                agentId: agentId,
                chatId: chatId
              }
            })

            resolve({
              success: true,
              text: 'Documento editado correctamente'
            })
            return false

          } catch (error) {
            console.error('Error editing document:', error)

            await sendTextData({
              res,
              text: 'Error al editar el documento. Por favor, intenta de nuevo.',
              type: 'text',
              conf: {
                userId: id,
                agentId: agentId,
                chatId: chatId
              }
            })

            resolve({
              success: false,
              text: 'Error al editar el documento'
            })
            return false
          }
        }

        // Manejo para otros tipos (assets, contacts, agents)
        let db = null
        if (type === 'assets') {
          db = await connectDB(`db_${id}_assets`)
        } else if (type === 'contacts') {
          db = await connectDB(`db_${id}_contacts`)
        } else if (type === 'agents') {
          db = await connectDB(`db_${id}_agents`)
        } else {
          sendTextData({
            res,
            text: `No se encontró el ${type} #${isRAG[0].id}`,
            type: 'stream',
            conf: {
              userId: id,
              agentId: agentId,
              chatId: chatId
            }
          })

          resolve({
            success: true,
            text: 'Documento actualizado'
          })

          return false
        }

        const result = await db.find({
          selector: {
            _id: isRAG[0].id
          },
          limit: 1
        })

        if (result.docs.length == 0) {
          await sendTextData({
            res,
            text: `No se encontró el ${type} #${isRAG[0].id}`,
            type: 'stream',
            conf: {
              userId: id,
              agentId: agentId,
              chatId: chatId
            }
          })
        } else {

          const data = {
            ...result.docs[0],
            ...(json_response?.data?.removeFiled ? {} : json_response.data),
            updatedAt: new Date().toISOString(),
          }

          if (json_response.data?.removeField) {
            delete data[json_response.data.removeField]
            delete data.removeField
          }

          await db.insert(data)

          const responseRAG = cleanDataObject(data);

          await sendTextData({
            res,
            text: `Documento actualizado ${type} #${isRAG[0].id} \n 
${Object.entries(responseRAG).map(([key, value]) => `${key}: ${value}`).join('\n')}`,
            type: 'stream',
            conf: {
              userId: id,
              agentId: agentId,
              chatId: chatId
            }
          })
        }

        resolve({
          success: true,
          text: 'Documento actualizado'
        })
        return false

    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    meetEditItem
}