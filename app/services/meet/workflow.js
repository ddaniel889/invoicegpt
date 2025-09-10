const axios = require("axios");
const { extractCodeBlocks } = require("../automate/utils");
const { sendTextData } = require("../processChat.js");
const { assistantAgent, assistantPrompt } = require("../automate/utils.js");

// import { KpisAutomate } from "../automate/utils.js";

const { defaultAgents } = require("../../../src/utils/agentsModule.js");

const meetWorkflow = async ({
    res,
    text,
    type,
    conf
}) => {
    try {
        const {
            userId,
            agentId,
            chatId,
            token,
            automateSelected
        } = conf

        console.log('🎤 automateSelected', automateSelected)


        const agent = defaultAgents[automateSelected?.type || 'workflow'] || []

        let prompt = {
            num: 4,
            interlocutors: [
                agent.name,
                // '[name] api', 
                'FacturaGPT',
                'Workflow',
            ],
            kpis: [
                ...agent?.kpis || []
            ]
        }

        const response = await assistantPrompt({
            res,
            token,
            prompt: prompt,
            conf
        })

        console.log('🎤 response', response)

    
        return false
    } catch (error) {
        console.error(error)
    }
}

module.exports = {
    meetWorkflow
}
