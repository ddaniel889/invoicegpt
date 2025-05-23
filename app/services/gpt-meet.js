const axios = require("axios");
// const { OpenAIStream, StreamingTextResponse } = require("ai");
const tiktoken = require("tiktoken");
const fs = require('fs');
const path = require('path');

const { extractCodeBlocks } = require("./automate/utils");
const { connectDB } = require("../controllers/utils");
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
      const start = performance.now()
      // // Read valid emails from file
      // const validEmailsPath = path.join(__dirname, '../config/valid_emails.txt');
      // const validEmails = fs.readFileSync(validEmailsPath, 'utf-8')
      //   .split('\n')
      //   .map(email => email.trim())
      //   .filter(email => email); // Remove empty lines

      // // Check if user's email is in the list
      // if (!validEmails.includes(userId)) {
      //   const text = `Email no autorizado. Por favor, contacte al administrador para obtener acceso.`;
      //   res.write(
      //     JSON.stringify({
      //       type: 'error',
      //       timestamp: Date.now(),
      //       status: 403,
      //       data: {
      //         id: '123',
      //         text: text
      //       }
      //     }) + '\n'
      //   );

      //   resolve({
      //     success: false,
      //     text: text
      //   });
      //   return false;
      // }
      console.log('prompt', prompt)

      const skProjRegex = /^sk-proj-[A-Za-z0-9-_]{100,}$/;
      if (skProjRegex.test(prompt)) {
        const userData = {
          id: id,
          tokenGPT: prompt
        }
        await updateAccount(userData);
        const text = `El token ha sido ingresado correctamente. ¡Acceso autorizado! 🎉`
        for (let i = 0; i < 2; i++) {
          res.write(
            JSON.stringify({
              type: 'info',
              // timestamp: '',
              timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
              status: 301,
              data: {
                id: '123',
                text: text
              }
            }) + '\n'
          )
        }

        resolve({
          success: false,
          text: text
        });

        return false
      }


      if (!token || token === '' || token === undefined || token === null) {
        let text = `Parece que falta el token necesario para continuar. Asegúrate de ingresarlo correctamente. Si no tienes un token válido, es posible que necesites generar uno nuevo o revisar la configuración de autenticación. Si el problema persiste, revisa la documentación o contacta al soporte técnico para obtener asistencia.`
        for (let i = 0; i < 2; i++) {
          res.write(
            JSON.stringify({
              type: 'info',
              // timestamp: '',
              timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
              status: 301,
              data: {
                id: '123',
                text: text,
              },
            }) + '\n'
          )
        }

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


      let systemPrompt =
        `Eres un agente devuelveme la siguiente respuesta en JSON de la siguiente
      pregunta: ${prompt}, necesito que me respondas en este lenguaje: ${language || "español"}, 
      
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
      

      TYPE puede ser:
      - assets: Si está buscando productos o activos
      - contacts: Si está buscando contactos de clientes, proveedores, etc.
      - docs: Si está buscando documentos
      - graph: Si el usuario te pide una gráfica
      - api: Si el usuario te pide una conexión api
      - other: Si no está buscando nada en especifico

      {
        "type": "assets" | "contacts" | "docs" | "other" | "graph" | "api",
        "response": "respuesta del prompt",
        "sql": JSONSQL
      }

      ** OBJETO JSONSQL Entre 3 y 10 elementos**

      [{
         icon: '🔍',
         title: "titulo de la pregunta",
         text: "texto de la pregunta",
         sql: {
           selector: "codigo del selector couchdb"
         }
      },
      ...]

      ** Reglas importantes **
      El type solo puede ser: assets, contacts, docs, other, graph, api
      `

      console.log('systemPrompt', '23')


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
            }],
          }],
        }, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });


      const value_response = extractCodeBlocks(pre_response.data.choices[0].message.content)
      const json_response = JSON.parse(value_response[1])

      // json_response.sql.push(prompt)

      if (json_response.type == 'api') {
        // console.log('es de tipo api')
        for (let i = 0; i < 2; i++) {
          res.write(
            JSON.stringify({
              type: 'info',
              // timestamp: '',
              timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
              data: {
                id: '123',
                type: 'api',
                text: 'google',
              },
            }) + '\n'
          )
        }

        resolve({
          success: true,
          text: 'Mira tu nueva api'
        })

        return false
      } else if (json_response.type === 'graph') {

        const pre_response = await axios.post("https://api.openai.com/v1/chat/completions",
          {
            model: "gpt-4o-mini",
            temperature: 0.7,
            max_tokens: 2096,
            messages: [{
              role: 'user',
              content: [{
                type: 'text',
                text: `Basándote en este text ${systemPrompt} devuelve un JSon con la grafica
                añade type graph y style pie, luego crea un data con title y slices: ${chartTemplates.pie}`
              }],
            }],
          }, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });


        for (let i = 0; i < 2; i++) {
          res.write(
            JSON.stringify({
              type: 'info',
              // timestamp: '',
              timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
              data: {
                id: '123',
                type: 'graph',
                text: json_response.data,
              },
            }) + '\n'
          )
        }

        resolve({
          success: true,
          text: 'Mira tu nueva grafica'
        })

        return false
      } else if (json_response.type === 'other') {
        const text = json_response.response
        // console.log('text', text)

        const tokenInput = enc.encode(systemPrompt).length
        const tokenInputCost = (tokenInput / 1000000) * inputTokenPricePerThousand

        const tokenOutput = enc.encode(text).length
        const tokenOutputCost = (tokenOutput / 1000000) * outputTokenPricePerThousand

        // console.log('text11')
        // Split text into smaller chunks
        const chunkSize = 100; // characters per chunk
        const textChunks = [];

        for (let i = 0; i < text.length; i += chunkSize) {
          textChunks.push(text.slice(i, i + chunkSize));
        }

        // console.log('text22', textChunks)

        const finish = performance.now()
        const finishedAt = finish - start

        // console.log('textChunks', textChunks)
        // Send each chunk with a small delay
        for (let i = 0; i < textChunks.length; i++) {
          // console.log('textChunks', textChunks[i])
          res.write(
            JSON.stringify({
              type: 'info',
              timestamp: 'ABC123DEF4567890XYZ'.repeat(100000),
              data: {
                id: '123',
                input: {
                  token: tokenInput,
                  price: tokenInputCost,
                },
                output: {
                  token: tokenOutput,
                  price: tokenOutputCost,
                },
                finishedAt: finishedAt,
                text: textChunks[i],
                isLastChunk: i === textChunks.length - 1
              },
            }) + '\n'
          );

          // Add a small delay between chunks
          await new Promise(resolve => setTimeout(resolve, 50));
        }

        resolve({
          success: true,
          text: text
        })

        return false
      } else if (json_response.type !== 'other' && json_response.sql) {

        console.log('json_response', json_response)
        // ===================>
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
        // console.log('123456')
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
        //   // console.log('know_json', know_json)
        //   // console.log('pre_response', json_response.sql.selector)

        //   // const db = await connectDB(`db_${userId}_${json_response.type}`)
        //   // const result = await db.find({
        //   //   selector: know_json.sql.selector
        //   // })
        //   // console.log('result', result)


        //   if (result.docs.length > 0) {
        //     // return false
        //     // sql_knowledge.push(result.docs)
        //     sql_knowledge.push(result.docs)
        //   }

        //   // return false
        // }

        // console.log('sql_knowledge', sql_knowledge)







        // return false
        // const db = await connectDB(`db_${userId}_${json_response.type}`)
        // console.log('selector', json_response.type)
        // console.log('selector', json_response.sql.selector)  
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
        //           console.log('Error parsing stream data')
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




const sendTextData = async (res, text, type) => {
  try {
    const enc = tiktoken.encoding_for_model('gpt-4o-mini')
    const outputTokenPricePerThousand = 0.6

    let textChunk = ''

    if (type === 'action') {
      textChunk = JSON.stringify(text)
    } else {
      textChunk = text.replace(/\n/g, '<br/>');
    }

    const tokenOutput = enc.encode(textChunk).length;
    const tokenOutputCost = (tokenOutput / 1000000) * outputTokenPricePerThousand;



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
  } catch (error) {
    console.log('Error sending text data:', error);
  }
};



const validateToken = async (token) => {
  try {

    // openai
    //llama
    //claude
    //groq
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
  validateToken
}


const calculateTokens = async (token, text, model, type) => {
  try {
    const tokenizer = tiktoken.encoding_for_model(model);
    const maxWordsPerChunk = 8000;

    const chunks = splitTextIntoChunksByTokens(text, maxWordsPerChunk);

    let totalTokens = 0;
    let totalPrice = 0;
    const allEmbeddings = [];

    let n = 0;
    for (const chunk of chunks) {
      const tokens = tokenizer.encode(chunk).length;

      const response = await axios.post(
        "https://api.openai.com/v1/embeddings",
        {
          model: "text-embedding-3-small",
          input: chunk,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const tokensPerThousand = 1_000;
      let costPerThousandTokens = 0;

      if (type === "input") {
        switch (model) {
          case "gpt-4o":
            costPerThousandTokens = 0.0025;
            break;
          case "gpt-4o-mini":
            costPerThousandTokens = 0.00015;
            break;
          case "o1-preview":
            costPerThousandTokens = 0.015;
            break;
          case "o1-mini":
            costPerThousandTokens = 0.003;
            break;
          case "gpt-3.5-turbo":
            costPerThousandTokens = 0.003;
            break;
          case "gpt-3.5-turbo-16k":
            costPerThousandTokens = 0.003;
            break;
          case "gpt-4":
            costPerThousandTokens = 0.03;
            break;
          default:
            throw new Error("Unsupported model for input token pricing");
        }
      } else if (type === "output") {
        switch (model) {
          case "gpt-4o":
            costPerThousandTokens = 0.01;
            break;
          case "gpt-4o-mini":
            costPerThousandTokens = 0.0006;
            break;
          case "o1-preview":
            costPerThousandTokens = 0.06;
            break;
          case "o1-mini":
            costPerThousandTokens = 0.012;
            break;
          case "gpt-3.5-turbo":
            costPerThousandTokens = 0.006;
            break;
          case "gpt-3.5-turbo-16k":
            costPerThousandTokens = 0.004;
            break;
          case "gpt-4":
            costPerThousandTokens = 0.06;
            break;
          default:
            throw new Error("Unsupported model for output token pricing");
        }
      }

      const price = (tokens / tokensPerThousand) * costPerThousandTokens;

      totalTokens += tokens;
      totalPrice += price;

      allEmbeddings.push(...response.data.data.map((item) => item.embedding));
    }

    return {
      token: totalTokens,
      price: totalPrice.toFixed(10),
    };
  } catch (error) {
    console.log(
      "Error obtaining the embedding:",
      error.response ? error.response.data : error.message
    );
    throw error;
  }
};
