const axios = require("axios");
const { extractCodeBlocks } = require("../automate/utils");
const { sendTextData } = require("../processChat.js");
const { assistantAgent, assistantPrompt, assistantPromptAgent } = require("../automate/utils.js");

const { defaultAgents } = require("../../../src/utils/agentsModule.js");


// import { KpisAutomate } from "../automate/utils.js";

// const { defaultAgents } = require("../../../src/utils/agentsModule.js");

const meetAutomate = async ({
    res,
    text,
    type,
    conf
}) => {
    try {
        console.log('🎤 type', type)
        const fn = type.split('-')[1]


        const agent = defaultAgents[conf?.selectedAutomate?.type || 'workflow'] || []

        // console.log('🎤 agent', agent)

        if(fn == 'auth') {
            const subFn = type.split('-')[2]

            if(subFn == 'connect') {

                const response = await assistantPromptAgent({
                    res,
                    // type: 'automate',
                    prompt: text,
                    conf,
                    data: agent.data,
                    // action: agent.action
                })
    
            } else if(subFn == 'help') {
                const response = await assistantPrompt({
                    res,
                    type: 'automate',
                    prompt: {
                        num: Math.floor(Math.random() * 3) + 1,
                        interlocutors: [
                            'FacturaGPT: host y lider de la conversación',
                            // ..._prompt.data.scrapVariables.map(item => `${item.name}: ${item.description}`),
                        ],
                        kpis: [
                            'FacturaGPT va a ayudar a extraer información usando los interlocutores que son variables del scrap',
                            'Cada interlocutar es una variable habla sobre ella',
                            'Simula que FacturaGPT esta hablando a las variables para definir como seran',
                            // _prompt.data.scrapItem.description
                        ]
                    },
                    conf
                })

                console.log('🎤 response', response)
        
            }
        } else if(fn == 'connect') {
            const response = await assistantPromptAgent({
                res,
                // type: 'automate',
                prompt: text,
                conf,
                data: agent.data,   
                // action: agent.action
            })

        } else if(fn == 'help') {

            const response = await assistantPrompt({
                res,
                type: 'automate',
                prompt: {
                    num: Math.floor(Math.random() * 3) + 1,
                    interlocutors: [
                        'FacturaGPT: host y lider de la conversación',
                        // ..._prompt.data.scrapVariables.map(item => `${item.name}: ${item.description}`),
                    ],
                    kpis: [
                        'FacturaGPT va a ayudar a extraer información usando los interlocutores que son variables del scrap',
                        'Cada interlocutar es una variable habla sobre ella',
                        'Simula que FacturaGPT esta hablando a las variables para definir como seran',
                        // _prompt.data.scrapItem.description
                    ]
                },
                conf
            })

        } else if(fn == 'delete') {
            const response = await assistantPromptAgent({
                res,
                // type: 'automate',
                prompt: text,
                conf
            })
        } else if(fn == 'modify') {
            const response = await assistantPromptAgent({
                res,
                // type: 'automate',
                prompt: text,
                conf
            })
        }

        return false
    } catch (error) {
        console.error(error)
    }
}

module.exports = {
    meetAutomate
}
