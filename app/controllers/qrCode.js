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
      }
    });
    
    // console.log('QR Configurations found:', result.docs?.length || 0);
    // console.log('QR Configuration docs:', result.docs);
    
    // Sort results in JavaScript to avoid database index issues
    if (result.docs) {
      result.docs.sort((a, b) => {
        const dateA = new Date(a.createdAt || 0);
        const dateB = new Date(b.createdAt || 0);
        return dateB - dateA; // Descending order (newest first)
      });
    }
    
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

/**
 * Delete a saved QR configuration
 */
const deleteQRConfiguration = async (req, res) => {
  try {
    const { configId } = req.params;
    const user = req.user;
    const id = user._id.split("_").pop();

    if (!configId) {
      return res.status(400).json({
        success: false,
        message: "Configuration ID is required",
      });
    }

    // Connect to the QR database
    const db = await connectDB(`db_${id}_qr`);
    
    // Get the document to delete
    let docToDelete;
    try {
      docToDelete = await db.get(configId);
    } catch (error) {
      if (error.statusCode === 404) {
        return res.status(404).json({
          success: false,
          message: "QR configuration not found",
        });
      }
      throw error;
    }
    
    // Delete the document
    await db.destroy(docToDelete._id, docToDelete._rev);
    
    return res.status(200).json({
      success: true,
      message: "QR configuration deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting QR configuration:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete QR configuration",
      error: error.message,
    });
  }
};

module.exports = {
  saveQRConfiguration: catchedAsync(saveQRConfiguration),
  getAllQRConfigurations: catchedAsync(getAllQRConfigurations),
  deleteQRConfiguration: catchedAsync(deleteQRConfiguration),
};
