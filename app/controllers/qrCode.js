const { catchedAsync } = require("../utils/err");
const { connectDB } = require("./utils");

// /**
//  * Save QR configuration templates for future use
//  * Stores in a separate QR config database
//  */
const saveQRConfiguration = async (req, res) => {
  try {
    const { config } = req.body;
    const user = req.user;
    const id = user._id.split("_").pop();

    if (!config || !config.id) {
      return res.status(400).json({
        success: false,
        message: "Configuration ID is required",
      });
    }

    // Use a separate database for QR configurations
    const db = await connectDB(`db_${id}_qr`);
    
    // Create a document ID based on the QR config ID
    const docId = `qr-${config.id}`;
    
    // Check if the document already exists
    let existingDoc;
    try {
      existingDoc = await db.get(docId);
    } catch (error) {
      // Document doesn't exist, which is fine for a new config
      existingDoc = { _id: docId };
    }
    
    // Update the QR configuration
    const updatedDoc = {
      ...existingDoc,
      ...config,
      type: 'qr_config',
      updatedAt: new Date().toISOString(),
    };
    
    if (!existingDoc.createdAt) {
      updatedDoc.createdAt = updatedDoc.updatedAt;
    }
    
    // Save to database
    const response = await db.insert(updatedDoc);
    
    return res.status(200).json({
      success: true,
      message: "QR configuration saved successfully",
      data: response,
    });
  } catch (error) {
    console.error("Error saving QR configuration:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to save QR configuration",
      error: error.message,
    });
  }
};

/**
 * Get all saved QR configurations for the user
 */
const getAllQRConfigurations = async (req, res) => {
  try {
    const user = req.user;
    const id = user._id.split("_").pop();
    
    // Connect to the QR database
    const db = await connectDB(`db_${id}_qr`);
    
    // Query for all QR configurations
    const result = await db.find({
      selector: {
        type: 'qr_config'
      },
      sort: [{ createdAt: 'desc' }]
    });
    
    return res.status(200).json({
      success: true,
      configurations: result.docs || [],
    });
  } catch (error) {
    console.error("Error retrieving QR configurations:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve QR configurations",
      error: error.message,
    });
  }
};

module.exports = {
  saveQRConfiguration: catchedAsync(saveQRConfiguration),
  getAllQRConfigurations: catchedAsync(getAllQRConfigurations),
};
