const { connectDB } = require('../automate/utils');
const { sendTextData, sendRealTime } = require('../processChat');
const fs = require('fs');
const path = require('path');


const meetApp = async ({ res, prompt, type, conf }) => {

  try {
    console.log('meetApp - app', prompt, type, conf);

    console.log('appId - 1234', appId)
    console.log('appId - prompt', prompt)
    const assistantResult = await assistantAgent({
      res,
      prompt: `Vamos a crear una aplicación React. Necesito que me ayudes a definir los detalles.`,
      token,
      agent,
      userId: id,
      agentId: agentId,
      chatId: chatId,
      // threadId: null,
      // docId: null,
      appId: appId || 'new-app',
      action: {
        text: 'Aplicación React creada exitosamente',
        automate: []
      },
      data: {
        appName: {
          description: "Nombre de la aplicación",
          type: "text",
          required: true
        },
        appDescription: {
          description: "Descripción de lo que hace la aplicación",
          type: "text",
          required: true
        },
        appType: {
          description: "Tipo de aplicación (web, dashboard, ecommerce, blog, portfolio, etc.)",
          type: "text",
          required: true
        },
        features: {
          description: "Características principales que debe tener la aplicación (separadas por comas)",
          type: "text",
          required: false
        },
        styling: {
          description: "Estilo visual preferido (moderno, minimalista, corporativo, colorido, etc.)",
          type: "text",
          required: false
        },
        components: {
          description: "Componentes específicos que debe incluir (navbar, sidebar, forms, tables, etc.)",
          type: "text",
          required: false
        }
      }
    });

    console.log('assistantResult', assistantResult)

    if (assistantResult.success && assistantResult.data?.type === 'end-process') {
      // Generar el código React basado en los datos obtenidos
      await generateReactApp({
        res,
        token,
        prompt,
        appData: assistantResult.data,
        conf: {
          userId: id,
          agentId: agentId,
          chatId: chatId,
          appId: appId || 'new-app'
        }
      });
    }

  } catch (error) {
    console.error('Error al generar la aplicación React. Por favor, intenta de nuevo.', error);
  }
}

// const meetApp = async ({ res, prompt, type, conf }) => {
//   try {
//     console.log('meetApp - app', prompt, type, conf);


//     const { userId, agentId, chatId } = conf;
//     // const extractedId = `${userId}::${agentId}::${chatId}`;
//     const dbApp = await connectDB(`db_${userId}_app`);

//     const docId = 'demo-123'; // usaremos "app" como ID estático para los archivos de este proyecto

//     let doc;
//     try {
//       doc = await dbApp.get(docId);
//     } catch (err) {
//       if (err.statusCode === 404) {
//         doc = { _id: docId, files: {} };
//       } else {
//         throw err;
//       }
//     }

//     const files = { ...doc.files };

//     switch (type) {
//       case 'createFile':
//         if (files[prompt.path]) throw new Error('El archivo ya existe');
//         files[prompt.path] = prompt.content || '';
//         break;

//       case 'editFile':
//         if (!files[prompt.path]) throw new Error('El archivo no existe');
//         files[prompt.path] = prompt.content;
//         break;

//       case 'deleteFile':
//         if (!files[prompt.path]) throw new Error('No se puede eliminar. El archivo no existe');
//         delete files[prompt.path];
//         break;

//       case 'renameFile':
//         if (!files[prompt.oldPath]) throw new Error('Archivo original no encontrado');
//         if (files[prompt.newPath]) throw new Error('Archivo destino ya existe');
//         files[prompt.newPath] = files[prompt.oldPath];
//         delete files[prompt.oldPath];
//         break;

//       case 'writeToFileSystem':
//         // Crear el directorio ./code/ si no existe
//         const codeDir = path.join(__dirname, '../../../code');
//         if (!fs.existsSync(codeDir)) {
//           fs.mkdirSync(codeDir, { recursive: true });
//         }

//         // Crear el archivo en el sistema de archivos
//         const filePath = path.join(codeDir, prompt.path);
//         const fileDir = path.dirname(filePath);

//         // Crear directorios intermedios si no existen
//         if (!fs.existsSync(fileDir)) {
//           fs.mkdirSync(fileDir, { recursive: true });
//         }

//         // Escribir el contenido al archivo
//         fs.writeFileSync(filePath, prompt.content || '', 'utf8');

//         console.log(`✅ Archivo escrito exitosamente: ${filePath}`);
//         break;

//       case 'getAll':
//         return res.json({ files });

//       default:
//         throw new Error('Tipo de operación no soportado');
//     }

//     // Guardar el documento actualizado (excepto para writeToFileSystem)
//     if (type !== 'writeToFileSystem') {
//       const updated = await dbApp.insert({ ...doc, files });
//     }

//     // await sendText();
//     const data = {
//       files
//     }

//     console.log('data - app', data);

//     await sendTextData({
//       res,
//       data: data,
//       type: 'app',
//       conf: {
//         userId: userId,
//         agentId: agentId,
//         chatId: chatId,
//         appId: docId
//       }
//     })

//     return {
//       success: true,
//       data: {
//         files
//       }
//     }

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: error.message || 'Error inesperado' });
//   }
// };

module.exports = { meetApp };



const generateReactApp = async ({
  res,
  token,
  prompt,
  appData,
  conf,
  appId
}) => {
  try {
    const { userId, agentId, chatId, appId } = conf;

    // Extraer los datos de la aplicación
    const appName = appData.appName || 'ReactApp';
    const appDescription = appData.appDescription || 'Una aplicación React moderna';
    const appType = appData.appType || 'web';
    const features = appData.features || '';
    const styling = appData.styling || 'moderno';
    const components = appData.components || '';

    // Crear el prompt para generar el código React
    const reactPrompt = `
Genera una aplicación React completa basada en los siguientes requisitos:

**Información de la aplicación:**
- Nombre: ${appName}
- Descripción: ${appDescription}
- Tipo: ${appType}
- Características: ${features}
- Estilo: ${styling}
- Componentes: ${components}

**Requisitos técnicos:**
- Usa React 18+ con hooks
- Usa Tailwind CSS para estilos
- Crea una estructura de archivos organizada
- Incluye componentes reutilizables
- Usa TypeScript para mejor tipado
- Incluye un README.md con instrucciones
- Crea un package.json con dependencias necesarias

**Estructura de archivos requerida:**
- src/App.tsx (componente principal)
- src/components/ (carpeta de componentes)
- src/pages/ (carpeta de páginas)
- src/utils/ (carpeta de utilidades)
- src/types/ (carpeta de tipos TypeScript)
- public/index.html
- package.json
- README.md
- tailwind.config.js
- tsconfig.json

**Reglas importantes:**
- El código debe ser funcional y listo para usar
- Usa las mejores prácticas de React
- Incluye comentarios explicativos
- El diseño debe ser responsive
- Usa iconos de Heroicons o similar
- Incluye estados de carga y error
- Usa React Router para navegación si es necesario

Genera el código completo para cada archivo en formato JSON con la siguiente estructura:
{
  "files": {
    "src/App.tsx": "contenido del archivo",
    "src/components/Header.tsx": "contenido del archivo",
    ...
  }
}
`;

    // Llamar a OpenAI para generar el código
    // const response = await axios.post("https://api.openai.com/v1/chat/completions", {
    //   model: "gpt-4o-mini",
    //   temperature: 0.7,
    //   max_tokens: 4000,
    //   messages: [{
    //     role: 'user',
    //     content: reactPrompt
    //   }]
    // }, {
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${token}`,
    //     stream: true
    //   },
    //   responseType: 'stream'
    // });

    const response = await axios({
      method: 'post',
      url: 'https://api.openai.com/v1/chat/completions',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: 'gpt-4o-mini',
        messages: [{
          role: 'user',
          content: reactPrompt
        }],

        stream: true
      },
      responseType: 'stream'
    });



    let text = ''
    let buffer = ''
    const MIN_CHUNK_SIZE = 50



    response.data.on('data', async chunk => {
      const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.replace('data: ', '');
          if (jsonStr === '[DONE]') {
            // Send any remaining buffer content
            if (buffer.length > 0) {
              await sendTextData({
                res,
                data: {
                  path: prompt.path,
                  buffer,
                },
                type: 'app',
                conf: {
                  // threadId: threadId,
                  // docId: docId
                  appId: appId
                }
              })
              text += buffer
              buffer = ''
            }
            return;
          }

          try {
            const json = JSON.parse(jsonStr);
            const content = json.choices?.[0]?.delta?.content;

            if (content) {
              buffer += content

              // Send chunk when it reaches minimum size
              if (buffer.length >= MIN_CHUNK_SIZE) {
                // sconsole.log('buffer', buffer)
                await sendTextData({
                  res,
                  data: {
                    path: prompt.path,
                    buffer,
                  },
                  type: 'app',
                  conf: {
                    // threadId: threadId,
                    // docId: docId
                    appId: appId
                  }
                })
                text += buffer
                buffer = ''
              }
            }
          } catch (err) {
            console.error('Error al parsear JSON:', err.message);
          }
        }
      }
    });

    response.data.on('end', async () => {

      // console.log('step6 generateReactApp', text)


      if (userId && agentId && chatId) {
        await sendTextData({
          res,
          data: {
            path: prompt.path,
            buffer: text,
          },
          type: 'app',
          conf: {
            userId: userId,
            agentId: agentId,
            chatId: chatId,
            // threadId: threadId,
            // docId: docId,
            appId: appId
          }
        })
      }

      res.end();
      return {
        success: true,
        text: text
      }
    });

    response.data.on('error', err => {
      console.error('Error de stream:', err.message);
      return {
        success: false,
        text: 'Error al procesar la solicitud2'
      }
    });

    // const generatedCode = response.data.choices[0].message.content;
    // console.log('generatedCode', generatedCode)
    // // Extraer el JSON del código generado
    // const codeMatch = generatedCode.match(/\{[\s\S]*\}/);
    // if (!codeMatch) {
    //   throw new Error('No se pudo extraer el código JSON');
    // }

    // const filesData = JSON.parse(codeMatch[0]);

    // console.log('filesData', filesData)
    // // Guardar los archivos en la base de datos
    // const dbApp = await connectDB(`db_${userId}_app`);

    // let doc;
    // try {
    //   doc = await dbApp.get(appId);
    // } catch (err) {
    //   if (err.statusCode === 404) {
    //     doc = { _id: appId, files: {} };
    //   } else {
    //     throw err;
    //   }
    // }

    // // Actualizar los archivos
    // doc.files = { ...doc.files, ...filesData.files };

    // await dbApp.insert(doc);

    // // Enviar la respuesta al frontend
    // await sendTextData({
    //   res,
    //   data: {
    //     files: doc.files,
    //     appName,
    //     appDescription,
    //     appType
    //   },
    //   type: 'app',
    //   conf: {
    //     userId,
    //     agentId,
    //     chatId,
    //     appId
    //   }
    // });

  } catch (error) {
    console.error('Error generating React app:', error);

    await sendTextData({
      res,
      text: 'Error al generar la aplicación React. Por favor, intenta de nuevo.',
      type: 'text',
      conf: {
        userId: conf.userId,
        agentId: conf.agentId,
        chatId: conf.chatId
      }
    });
  }
};
