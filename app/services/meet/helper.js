
const fs = require("fs");
const path = require("path");
const { sendTextData, sendRealTime, getTokensById } = require("../processChat.js");

const { helpContent } = require('./help/index.js')

let cachedHelpText = null;
const getHelpText = () => {
  if (cachedHelpText) return cachedHelpText;
  try {
    const helpJsonPath = path.resolve(
      "/var/www/facturagpt/src/translation/helpPage/es/helpPage.json"
    );
    const raw = fs.readFileSync(helpJsonPath, "utf-8");
    const data = JSON.parse(raw);
    const values = Object.values(data)
      .filter((v) => typeof v === "string" && v.trim().length > 0)
      .join("\n");
    cachedHelpText = values;
    return cachedHelpText;
  } catch (e) {
    console.error("No se pudo cargar helpPage.json:", e?.message || e);
    return "";
  }
};

// const getToken = async (userId, conf) => {
//   if (conf?.token && typeof conf.token === "string") return conf.token;
//   if (process.env.OPENAI_API_KEY) return process.env.OPENAI_API_KEY;
//   try {
//     // const authDoc = await getTokensById(userId);

//     const dbAuth = await connectDB(`db_${selectedWorkspace}_auth`);
//     const auths = await dbAuth.find({ selector: { userId: id } });


//     const active = auths?.auths?.find((t) => t?.active && t?.token);
//     return active?.token || null;
//   } catch (e) {
//     return null;
//   }
// };

const meetHelper = async ({ res, text, type, conf }) => {
  try {
    const {
        userId, 
        agentId, 
        chatId, 
        token,
        selectedWorkspace
    } = conf || {};


    if(!type) {

      await sendTextData({
        res,
        token,
        data: {
          text: "Hola, soy el asistente de ayuda de FacturaGPT. ¿En qué puedo ayudarte?",
          type: 'text',
        },
        type: "helper",
        conf: {
          userId,
          agentId,
          chatId,
          selectedWorkspace
        }
      });
    }


    const helpText = getHelpText();

    const prompt = ` Quiero información sobre ${text} en 4 fragmentos de 1000 caracteres coge la infromación de la base de documemnto que te di antes `
   
    const systemPrompt = [
      {
        role: "system",
        content:
          "Eres un asistente de ayuda de FacturaGPT. Responde de forma breve, clara y en español."
      },
      {
        role: "system",
        content: `Base de conocimiento (helpPage):\n\n${helpText}\n\n${JSON.stringify(helpContent)}`,
      },
      {
        role: "user",
        content: prompt || "",
      },
    ];

    await sendRealTime({
      res,
      token,
      systemPrompt,
      userId,
      agentId,
      chatId,
    });
  } catch (error) {
    console.error(error);
  }
};

module.exports = {
  meetHelper,
};