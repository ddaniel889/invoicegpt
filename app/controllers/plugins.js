const fs = require('fs');
const path = require('path');
const plugins = [];

const loadPlugins = () => {
    const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
    return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
}

const addPlugins = () => {
    const plugins = fs.readdirSync(path.join(__dirname, '../plugin'));
    return plugins.map(plugin => require(path.join(__dirname, '../plugin', plugin)));
}

const getPlugins = () => {
    return plugins;
}

const deletePlugins = () => {
    plugins = [];
}



const fnTest = async (req, res) => {
    try {

        console.log('e4rf5gh65fd')

        const token = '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'
        const systemPrompt = `
        Crea un resumen barrido
        `

        const prompt = `Hello como vas`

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
  

        return res.status(200).json({
            success: true,
            message: "test",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
    console.log('--------------------')
}

module.exports = {
    getPlugins,
    deletePlugins,
    addPlugins,
    loadPlugins,
    fnTest,
}




const extractCodeBlocks = (fullCode) => {
    const regexTripleQuotes = /```(\w+)[\s\S]+?```/g
    let matchesTripleQuotes = [...fullCode.matchAll(regexTripleQuotes)]
  
    if (matchesTripleQuotes.length > 0) {
      const codeBlock = matchesTripleQuotes[0][0]
      const codeType = matchesTripleQuotes[0][1].toLowerCase()
  
      const cleanedCodeBlock = codeBlock
        .replace(/```(\w+)/, '')
        .replace(/```$/, '')
        .trim()
  
      const cleanedCodeWithoutComments = cleanedCodeBlock
        .split('\n')
        .filter((line) => !line.trim().startsWith('//'))
        .join('\n')
  
      return [codeType, cleanedCodeWithoutComments]
    } else {
      const regexComments = /^\/\/.*$/gm
      const cleanedCodeWithoutComments = fullCode
        .replace(regexComments, '')
        .trim()
  
      return ['plaintext', cleanedCodeWithoutComments]
    }
  }
  