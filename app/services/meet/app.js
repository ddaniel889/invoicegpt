const { connectDB } = require('../automate/utils');
const { sendTextData, sendRealTime } = require('../processChat');
const fs = require('fs');
const path = require('path');


const meetApp = async ({ res, prompt, type, conf }) => {
  try {
    console.log('meetApp - app', prompt, type, conf);

  
    const { userId, agentId, chatId } = conf;
    // const extractedId = `${userId}::${agentId}::${chatId}`;
    const dbApp = await connectDB(`db_${userId}_app`);

    const docId = 'demo-123'; // usaremos "app" como ID estático para los archivos de este proyecto

    let doc;
    try {
      doc = await dbApp.get(docId);
    } catch (err) {
      if (err.statusCode === 404) {
        doc = { _id: docId, files: {} };
      } else {
        throw err;
      }
    }

    const files = { ...doc.files };

    switch (type) {
      case 'createFile':
        if (files[prompt.path]) throw new Error('El archivo ya existe');
        files[prompt.path] = prompt.content || '';
        break;

      case 'editFile':
        if (!files[prompt.path]) throw new Error('El archivo no existe');
        files[prompt.path] = prompt.content;
        break;

      case 'deleteFile':
        if (!files[prompt.path]) throw new Error('No se puede eliminar. El archivo no existe');
        delete files[prompt.path];
        break;

      case 'renameFile':
        if (!files[prompt.oldPath]) throw new Error('Archivo original no encontrado');
        if (files[prompt.newPath]) throw new Error('Archivo destino ya existe');
        files[prompt.newPath] = files[prompt.oldPath];
        delete files[prompt.oldPath];
        break;

      case 'writeToFileSystem':
        // Crear el directorio ./code/ si no existe
        const codeDir = path.join(__dirname, '../../../code');
        if (!fs.existsSync(codeDir)) {
          fs.mkdirSync(codeDir, { recursive: true });
        }
        
        // Crear el archivo en el sistema de archivos
        const filePath = path.join(codeDir, prompt.path);
        const fileDir = path.dirname(filePath);
        
        // Crear directorios intermedios si no existen
        if (!fs.existsSync(fileDir)) {
          fs.mkdirSync(fileDir, { recursive: true });
        }
        
        // Escribir el contenido al archivo
        fs.writeFileSync(filePath, prompt.content || '', 'utf8');
        
        console.log(`✅ Archivo escrito exitosamente: ${filePath}`);
        break;

      case 'getAll':
        return res.json({ files });

      default:
        throw new Error('Tipo de operación no soportado');
    }

    // Guardar el documento actualizado (excepto para writeToFileSystem)
    if (type !== 'writeToFileSystem') {
      const updated = await dbApp.insert({ ...doc, files });
    }
    
    // await sendText();
    const data = {
      files
    }

    console.log('data - app', data);

    await sendTextData({
      res,
      data: data,
      type: 'app',
      conf: {
        userId: userId,
        agentId: agentId,
        chatId: chatId,
        appId: docId
      }
    })
    
    return {
      success: true,
      data: {
        files
      }
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Error inesperado' });
  }
};

module.exports = { meetApp };
