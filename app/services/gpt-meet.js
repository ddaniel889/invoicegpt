const axios = require("axios");
// const { OpenAIStream, StreamingTextResponse } = require("ai");
const tiktoken = require("tiktoken");
// const fs = require('fs');
// const path = require('path');

const { extractCodeBlocks } = require("./automate/utils");
// const { connectDB } = require("../controllers/utils");
const { updateAccount } = require('./user');


const chartTemplates = {
  flow: `
\`\`\`mermaid
graph TD
    A[Inicio] --> B[Proceso]
    B --> C[Fin]
\`\`\``,

  pie: `
\`\`\`mermaid
pie
    title Distribución
    "A" : 30
    "B" : 70
\`\`\``,

  sequence: `
\`\`\`mermaid
sequenceDiagram
    A->>B: Mensaje
    B-->>A: Respuesta
\`\`\``,

  bar: `
\`\`\`mermaid
bar
    title Valores
    "A" : 20
    "B" : 30
    "C" : 50
\`\`\``
};


const meetGPT = async (res, prompt, token, userId, id, language, description, tone, answer) => {
  return new Promise(async (resolve, reject) => {
    try {
      console.log('prompt', prompt)
      const start = performance.now()

      const skProjRegex = /^sk-proj-[A-Za-z0-9-_]{100,}$/;
      if (skProjRegex.test(prompt)) {
        const userData = {
          id: id,
          tokenGPT: prompt
        }
        await updateAccount(userData);
        const text = `El token ha sido ingresado correctamente. ¡Acceso autorizado! 🎉`
        // for (let i = 0; i < 2; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       // timestamp: '',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       status: 301,
        //       data: {
        //         id: '123',
        //         text: text
        //       }
        //     }) + '\n'
        //   )
        // }

        sendTextData(res, text, 'text')

        resolve({
          success: false,
          text: text
        });

        return false
      }


      if (!token || token === '' || token === undefined || token === null) {
        let text = `Parece que falta el token necesario para continuar. Asegúrate de ingresarlo correctamente. Si no tienes un token válido, es posible que necesites generar uno nuevo o revisar la configuración de autenticación. Si el problema persiste, revisa la documentación o contacta al soporte técnico para obtener asistencia.`
        // for (let i = 0; i < 2; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       // timestamp: '',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       status: 301,
        //       data: {
        //         id: '123',
        //         text: text,
        //       },
        //     }) + '\n'
        //   )
        // }

        sendTextData(res, text, 'text')

        resolve({
          success: false,
          text: text
        });
        return false
      }


      // INI MEET GPT
      const inputTokenPricePerThousand = 0.15 // $0.15 por 1,000,000 tokens
      const outputTokenPricePerThousand = 0.6 // $0.60 por 1,000,000 tokens
      const enc = tiktoken.encoding_for_model('gpt-4o-mini')


      let systemPrompt = `
      Eres un agente que tiene que devolverme un JSON con el siguiente formato:

      {
        "type": "table" | "assets" | "contacts" | "docs" | "other" | "graph" | "api",
      }

        TYPE según la consulta del cliente:
      - table: Si el usuario te pide una tabla
      - assets: Si el usuario pregunta por productos o activos
      - contacts: Si el usuario pregunta por contactos de clientes, proveedores, etc.
      - docs: Si el usuario pregunta por documentos
      - graph: Si el usuario te pide una gráfica
      - api: Si el usuario te pide una conexión api
      - other: Si no está buscando nada en especifico o no se puede determinar el tipo
      
      `



      const pre_response = await axios.post("https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 2096,
          messages: [{
            role: 'user',
            content: [{
              type: 'text',
              text: systemPrompt
            },
            {
              type: 'text',
              text: prompt
            }]
          }],
        }, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });


      const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)
      const json_response = JSON.parse(value_response[1])


      console.log('json_response', json_response)
      // json_response.sql.push(prompt)

      if (json_response.type == 'api') {
        // for (let i = 0; i < 2; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       // timestamp: '',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       data: {
        //         id: '123',
        //         type: 'api',
        //         text: 'google',
        //       },
        //     }) + '\n'
        //   )
        // }

        sendTextData(res, 'google', 'text')

        resolve({
          success: true,
          text: 'Mira tu nueva api'
        })

        return false
      } else if (json_response.type === 'assets-1') {


        // {
        //   "type": "assets" | "contacts" | "docs" | "other" | "graph" | "api",
        //   "response": "respuesta del prompt",
        //   "sql": JSONSQL
        // }

        // ** OBJETO JSONSQL Entre 3 y 10 elementos**

        // [{
        //    icon: '🔍',
        //    title: "titulo de la pregunta",
        //    text: "texto de la pregunta",
        //    sql: {
        //      selector: "codigo del selector couchdb"
        //    }
        // },
        // ...]


      } else if (json_response.type === 'automate') {
        console.log('json_response.data', json_response.data)
        
        let systemPrompt = `
        Eres un agente y vas a devolverme una lista como 

        [{
          title: "titulo de la pregunta",
          text: "texto de la pregunta",
          sql: {
            selector: "codigo del selector couchdb"
          }
        }, ..]
        `
        const response = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{ 
                type: 'text',
                text: systemPrompt
              }]
            }],
          }, {
            headers: {
              'Content-Type': 'application/json', 
              Authorization: `Bearer ${token}`,
            },
          });

        console.log('response', response.data)

        const value_response = extractCodeBlocks(response.data.choices[0].message.content)
        const json_response_data = JSON.parse(value_response[1])
        console.log('json_response_data', json_response_data)

        sendTextData(res, json_response_data, 'automate')
        sendTextData(res, '', 'pause')
        resolve({
          success: true,
          text: 'Mira tu nueva automatizacion'
        })
        return false
     }else if (json_response.type === 'graph') {

        const json_response = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{
                type: 'text',
                text: `Analiza el siguiente texto y crea una visualización de datos apropiada:

${systemPrompt}

Basándote en el contenido, genera un JSON con la siguiente estructura:
{
  "type": "graph",
  "style": "pie|bar|flow|sequence", // Elige el estilo más apropiado para los datos
  "data": {
    "title": "Título descriptivo de la visualización",
    // Para gráficos de pie:
    "slices": [
      {"label": "Categoría 1", "value": 30},
      {"label": "Categoría 2", "value": 70}
    ],
    // Para gráficos de barras:
    "bars": [
      {"label": "Categoría 1", "value": 20},
      {"label": "Categoría 2", "value": 30}
    ],
    // Para diagramas de flujo:
    "nodes": [
      {"id": "A", "label": "Inicio"},
      {"id": "B", "label": "Proceso"},
      {"id": "C", "label": "Fin"}
    ],
    "edges": [
      {"from": "A", "to": "B"},
      {"from": "B", "to": "C"}
    ],
    // Para diagramas de secuencia:
    "participants": ["A", "B"],
    "messages": [
      {"from": "A", "to": "B", "text": "Mensaje"},
      {"from": "B", "to": "A", "text": "Respuesta"}
    ]
  }
}

Elige el tipo de visualización más apropiado basándote en los datos y el contexto proporcionado.`
              }],
            }],
          }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        console.log('json_response.data', json_response.data.choices[0].message.content)

        // const json_response_data = JSON.parse(json_response.data.choices[0].message.content)
      
        const value_response = extractCodeBlocks(json_response.data.choices[0].message.content)
        const json_response_data = JSON.parse(value_response[1])
        console.log('json_response_data', json_response_data)
        // for (let i = 0; i < 2; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       // timestamp: '',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       data: {
        //         id: '123',
        //         type: 'graph',
        //         text: json_response.data,
        //       },
        //     }) + '\n'
        //   )
        // }

        // console.log('json_response_data', json_response_data)

        sendTextData(res, json_response_data, 'graph')
        sendTextData(res, 'ee', 'pause')
        resolve({
          success: true,
          text: 'Mira tu nueva grafica'
        })

        return false
      } else if (json_response.type === 'table') {
        
        console.log('json_response.data', json_response.data)
        sendTextData(res, 'Mira tu nueva grafica', 'table')
        sendTextData(res, 'ee', 'pause')
        resolve({
          success: true,
          text: 'Mira tu nueva grafica'
        })

        return false
      } else if (json_response.type === 'other') {

        let systemPrompt =
          `Eres un agente que tiene las siguientes reglas:

       Necesito que me respondas en este lenguaje: ${language || "español"}, 
      
      Adapta el **tono de la respuesta** según la siguiente escala:
      - 0 = Muy coloquial
      - 5 = Muy formal  
      Utiliza un tono nivel: ${tone || 3}.

  - **Extensión de la respuesta** (escala del 1 al 5):
    - 1 = Muy corta (una o dos frases)
    - 5 = Muy larga (respuesta detallada, varios párrafos si es necesario)
     Nivel de extensión solicitado: ${answer || 3}

      Ten en cuenta la siguiente configuración adicional para tu respuesta:
      ${description}
      

      ** Reglas importantes **
      El type solo puede ser: assets, contacts, docs, other, graph, api`


        // const pre_response = await axios.post("https://api.openai.com/v1/chat/completions",
        //   {
        //     model: "gpt-4o-mini",
        //     temperature: 0.7,
        //     max_tokens: 2096,
        //     messages: [{
        //       role: 'user',  
        //       content: [{
        //         type: 'text',
        //         text: systemPrompt
        //       },
        //       {
        //         type: 'text',
        //         text: prompt
        //       }]
        //     }],
        //     stream: true
        //   }, {
        //     headers: {
        //       'Content-Type': 'application/json',
        //       Authorization: `Bearer ${token}`,
        //     },
        //   });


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
              content: systemPrompt
            }, {
              role: 'user',
              content: prompt
            }],
            stream: true
          },
          responseType: 'stream'
        });
        // console.log('response', response)

        let text = ''
        response.data.on('data', chunk => {
          const lines = chunk.toString().split('\n').filter(line => line.trim() !== '');

          // console.log('lines', lines)
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const jsonStr = line.replace('data: ', '');
              if (jsonStr === '[DONE]') return;

              try {
                const json = JSON.parse(jsonStr);
                const content = json.choices?.[0]?.delta?.content;
                sendTextData(res, content, 'text')
                text += content
                if (content) process.stdout.write(content); // Muestra en consola
              } catch (err) {
                console.error('Error al parsear JSON:', err.message);
              }
            }
          }
        });

        response.data.on('end', () => {
          // console.log('\n[Stream finalizado]');
          resolve({
            success: true,
            text: text
          })
        });

        response.data.on('error', err => {
          console.error('Error de stream:', err.message);
        });



        // const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)
        // const json_response = JSON.parse(value_response[1])
        // const text = json_response.response

        // const tokenInput = enc.encode(systemPrompt).length
        // const tokenInputCost = (tokenInput / 1000000) * inputTokenPricePerThousand

        // const tokenOutput = enc.encode(text).length
        // const tokenOutputCost = (tokenOutput / 1000000) * outputTokenPricePerThousand

        // // Split text into smaller chunks
        // const chunkSize = 100; // characters per chunk
        // const textChunks = [];

        // for (let i = 0; i < text.length; i += chunkSize) {
        //   textChunks.push(text.slice(i, i + chunkSize));
        // }

        // const finish = performance.now()
        // const finishedAt = finish - start
        // Send each chunk with a small delay
        // for (let i = 0; i < textChunks.length; i++) {
        //   res.write(
        //     JSON.stringify({
        //       type: 'info',
        //       timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
        //       finishedAt: finishedAt,
        //       data: {
        //         id: '123',
        //         input: {
        //           token: tokenInput,
        //           price: tokenInputCost,
        //         },
        //         output: {
        //           token: tokenOutput,
        //           price: tokenOutputCost,
        //         },
        //         text: textChunks[i],
        //         isLastChunk: i === textChunks.length - 1
        //       },
        //     }) + '\n'
        //   );

        //   // Add a small delay between chunks
        //   await new Promise(resolve => setTimeout(resolve, 50));
        // }

        // sendTextData(res, text, 'text', { tokenInput, tokenInputCost, tokenOutput, tokenOutputCost })

        // resolve({
        //   success: true,
        //   text: text
        // })

        // return false
      } else if (json_response.type !== 'other' && json_response.sql) {

        sendTextData(res, json_response.response, 'text')
        sendTextData(res, '', 'pause')

        sendTextData(res, json_response.sql, 'action')
        sendTextData(res, '', 'pause')
        sendTextData(res, '3552456433456', 'text')
        // sendTextData(res, 'Buscando información en la base de datos...', 'text')
        // sendTextData(res, '', 'pause')
        // sendTextData(res, [{
        //   icon: '🔍',
        //   title: 'Buscar productos',
        //   sql: {
        //     selector: { text: '435' }
        //   }
        // }, {
        //   icon: '🔍',
        //   title: 'Buscar contactos',
        //   sql: {
        //     selector: { text: '435' }
        //   }
        // }], 'action')

        // sendTextData(res, '', 'pause')
        // sendTextData(res, 'Voy a hacer algo sorprendente...', 'text')
        // sendTextData(res, 'Jajaja woow, no te lo crees.. todavía no lo he hecho...', 'text')
        // return false
        // const sql_knowledge = [];
        // for (const query of json_response.sql) {
        //   const prompt = `
        //   De la siguiente pregunta: 
        //   ${query}

        //   Creame un selector para la consulta de la base de datos couchdb que tenga parecido a lo que querremos
        //   devuelveme el selector en JSON

        //   {
        //     icon: '🔍',
        //     title: "titulo de la pregunta",
        //     text: "texto de la pregunta",
        //     sql: {
        //       selector: "codigo del selector couchdb"
        //     }
        //   }
        //   `

        //   const know_response = await axios.post("https://api.openai.com/v1/chat/completions",
        //     {
        //       model: "gpt-4o-mini",
        //       temperature: 0.7,
        //       max_tokens: 2096,
        //       messages: [{
        //         role: 'user',
        //         content: [{
        //           type: 'text',
        //           text: prompt
        //         }],
        //       }],
        //     }, {
        //     headers: {
        //       'Content-Type': 'application/json',
        //       Authorization: `Bearer ${token}`,
        //     },
        //   });

        //   const know_value = extractCodeBlocks(know_response.data.choices[0].message.content)
        //   const know_json = JSON.parse(know_value[1])

        //   // const db = await connectDB(`db_${userId}_${json_response.type}`)
        //   // const result = await db.find({
        //   //   selector: know_json.sql.selector
        //   // })


        //   if (result.docs.length > 0) {
        //     // return false
        //     // sql_knowledge.push(result.docs)
        //     sql_knowledge.push(result.docs)
        //   }

        //   // return false
        // }




        // return false
        // const db = await connectDB(`db_${userId}_${json_response.type}`)
        // let selector = json_response.sql.selector
        // delete selector.type
        // const result = await db.find({
        //   selector: {}
        //   // selector: selector
        // })
        // systemPrompt =
        //   `Actua como un asesor fiscal y contesta la siguiente pregunta:
        // ${prompt}
        // `
        // if (result.docs.length > 0) {
        //   systemPrompt += `
        //   Ten en cuenta el siguiente contexto:
        //   ${JSON.stringify(result.docs)}          `
        //   // ${result.docs.map(doc => doc.response).join('\n')}
        // }

        // const conversation = [{
        //   role: 'user',
        //   content: [{
        //     type: 'text',
        //     text: systemPrompt
        //   }],
        // }];

        // try {
        //   const tokenInput = enc.encode(systemPrompt).length
        //   const tokenInputCost = (tokenInput / 1000000) * inputTokenPricePerThousand

        //   for (const [index, userMessage] of conversation.entries()) {
        //     const response = await axios.post("https://api.openai.com/v1/chat/completions", {
        //       model: "gpt-4o-mini",
        //       temperature: 0.7,
        //       max_tokens: 2096,
        //       messages: [userMessage],
        //       stream: true,
        //     }, {
        //       headers: {
        //         'Content-Type': 'application/json',
        //         Authorization: `Bearer ${token}`,
        //       },
        //       responseType: 'stream',
        //     });


        //     let value = ''
        //     response.data.on('data', (chunk) => {
        //       const lines = chunk
        //         .toString()
        //         .split('\n')
        //         .filter((line) => line.trim() !== '')
        //       for (const line of lines) {
        //         const message = line.replace(/^data: /, '')
        //         if (message === '[DONE]') {
        //           break
        //         }
        //         try {
        //           const parsed = JSON.parse(message)
        //           if (parsed.choices && parsed.choices.length > 0) {
        //             let textChunk = parsed.choices[0].delta.content || ''
        //             textChunk = textChunk.replace(/\n/g, '<br/>');

        //             let tokenOutput = enc.encode(textChunk).length
        //             const tokenOutputCost =
        //               (tokenOutput / 1000000) * outputTokenPricePerThousand

        //             value += textChunk
        //             res.write(
        //               JSON.stringify({
        //                 type: 'info',
        //                 // timestamp: '',
        //                 timestamp: 'ABC123DEF4567890XYZ'.repeat(1000),
        //                 data: {
        //                   id: '123',
        //                   input: {
        //                     token: tokenInput,
        //                     price: tokenInputCost,
        //                   },
        //                   output: {
        //                     token: tokenOutput,
        //                     price: tokenOutputCost,
        //                   },
        //                   text: textChunk,
        //                 },
        //               }) + '\n'
        //             )
        //           }
        //         } catch (error) {
        //           console.error('Error parsing stream data')
        //         }
        //       }
        //     })


        //     response.data.on('end', () => {
        //       resolve({
        //         success: true,
        //         text: value
        //       });
        //     })

        //   }

        // } catch (e) {
        //   resolve({
        //     success: false,
        //     text: 'hello world a por otra cosa mariposa!'
        //   });
        // }
      }
    } catch (e) {
      resolve({
        success: false,
        text: 'Error al procesar la solicitud'
      });
    }
  })
}




const sendTextData = async (res, text, type, conf = {}) => {
  try {

    const { tokenInput = 0, tokenInputCost = 0, tokenOutput = 0, tokenOutputCost = 0 } = conf

    const enc = tiktoken.encoding_for_model('gpt-4o-mini')
    const outputTokenPricePerThousand = 0.6

    let textChunk = ''


    if (type === 'action') {
      textChunk = JSON.stringify(text)
    } else if (type === 'graph') {
      textChunk = text
    } else if (type === 'automate') {
      textChunk = JSON.stringify(text)
    } else {
      textChunk = text?.replace(/\n/g, '<br/>') || text;
    }

    // const tokenOutput = enc.encode(textChunk).length;
    // const tokenOutputCost = (tokenOutput / 1000000) * outputTokenPricePerThousand;


    for (let i = 0; i < 1; i++) {
      res.write(
        JSON.stringify({
          type: 'info',
          timestamp: 'ABC123DEF4567890XYZ'.repeat(1000),
          data: {
            id: '1234',
            type: type,
            input: {
              token: 0,
              price: 0,
            },
            output: {
              token: tokenOutput,
              price: tokenOutputCost,
            },
            text: textChunk,
          },
        }) + '\n'
      );
    }
    // Add a 2 second delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    res.end(); 
  } catch (error) {
    console.error('Error sending text data:', error);
  }
};



const validateToken = async (token) => {
  try {

    //openai
    //llama
    //claude
    //mistral
    //gemini
    //grok

    await axios.get("https://api.openai.com/v1/models", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return true
  } catch (e) {
    return false
  }
}


module.exports = {
  meetGPT,
  validateToken,
  sendTextData
}


// const calculateTokens = async (token, text, model, type) => {
//   try {
//     const tokenizer = tiktoken.encoding_for_model(model);
//     const maxWordsPerChunk = 8000;

//     const chunks = splitTextIntoChunksByTokens(text, maxWordsPerChunk);

//     let totalTokens = 0;
//     let totalPrice = 0;
//     const allEmbeddings = [];

//     let n = 0;
//     for (const chunk of chunks) {
//       const tokens = tokenizer.encode(chunk).length;

//       const response = await axios.post(
//         "https://api.openai.com/v1/embeddings",
//         {
//           model: "text-embedding-3-small",
//           input: chunk,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const tokensPerThousand = 1_000;
//       let costPerThousandTokens = 0;

//       if (type === "input") {
//         switch (model) {
//           case "gpt-4o":
//             costPerThousandTokens = 0.0025;
//             break;
//           case "gpt-4o-mini":
//             costPerThousandTokens = 0.00015;
//             break;
//           case "o1-preview":
//             costPerThousandTokens = 0.015;
//             break;
//           case "o1-mini":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-3.5-turbo":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-3.5-turbo-16k":
//             costPerThousandTokens = 0.003;
//             break;
//           case "gpt-4":
//             costPerThousandTokens = 0.03;
//             break;
//           default:
//             throw new Error("Unsupported model for input token pricing");
//         }
//       } else if (type === "output") {
//         switch (model) {
//           case "gpt-4o":
//             costPerThousandTokens = 0.01;
//             break;
//           case "gpt-4o-mini":
//             costPerThousandTokens = 0.0006;
//             break;
//           case "o1-preview":
//             costPerThousandTokens = 0.06;
//             break;
//           case "o1-mini":
//             costPerThousandTokens = 0.012;
//             break;
//           case "gpt-3.5-turbo":
//             costPerThousandTokens = 0.006;
//             break;
//           case "gpt-3.5-turbo-16k":
//             costPerThousandTokens = 0.004;
//             break;
//           case "gpt-4":
//             costPerThousandTokens = 0.06;
//             break;
//           default:
//             throw new Error("Unsupported model for output token pricing");
//         }
//       }

//       const price = (tokens / tokensPerThousand) * costPerThousandTokens;

//       totalTokens += tokens;
//       totalPrice += price;

//       allEmbeddings.push(...response.data.data.map((item) => item.embedding));
//     }

//     return {
//       token: totalTokens,
//       price: totalPrice.toFixed(10),
//     };
//   } catch (error) {
//     console.error(
//       "Error obtaining the embedding:",
//       error.response ? error.response.data : error.message
//     );
//     throw error;
//   }
// };
