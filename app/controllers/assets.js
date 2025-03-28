
const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

const { v4: uuidv4 } = require("uuid");

const getAllAssets = async (req, res) => {
    try {
      const user = req.user
      const id = user._id.split('_').pop()
  
      const dbAssets = await connectDB(`db_${id}_assets`)
  
      const resp = await dbAssets.find({
        selector: {}
      })
  
      // console.log('products', resp)
  
      return res.status(200).send({
        succeess: true,
        assets: resp.docs
      })
  
    } catch (err) {
      return res.status(400).send('Not found')
    }
  }


  module.exports = {
    getAllAssets: catchedAsync(getAllAssets),
 
  };