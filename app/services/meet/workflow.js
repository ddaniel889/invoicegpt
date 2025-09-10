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
            selectedAutomate
        } = conf

        console.log('🎤 selectedAutomate', selectedAutomate)


        const agent = defaultAgents[selectedAutomate?.type || 'workflow'] || []

        console.log('🎤 agent', agent)

        let prompt = {
            num: 4,
            interlocutors: [
                selectedAutomate?.type,
                // '[name] api', 
                'facturagpt',
                // 'Workflow',
            ],
            kpis: [
                ...agent?.automater || [],
                ...selectedAutomate?.kpis || []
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
