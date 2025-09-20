const { sendSuccessResponse, sendErrorResponse } = require('../utils/responseUtils');

// Upload file
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return sendErrorResponse(res, 'No file uploaded', 400);
    }
    
    // req.file already contains the Cloudinary result
    const fileData = {
      url: req.file.path,
      name: req.file.originalname,
      type: req.file.mimetype,
      // Add additional Cloudinary info if needed
      public_id: req.file.filename
    };
    
    sendSuccessResponse(res, fileData, 'File uploaded successfully');
  } catch (error) {
    // console.log(error);
    sendErrorResponse(res, 'Failed to upload file', 500, error);
  }
};

// Multiple file upload
const uploadMultipleFiles = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return sendErrorResponse(res, 'No files uploaded', 400);
    }
    
    const filesData = req.files.map(file => ({
      url: file.path,
      name: file.originalname,
      type: file.mimetype,
      public_id: file.filename
    }));
    
    sendSuccessResponse(res, filesData, 'Files uploaded successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to upload files', 500, error);
  }
};

module.exports = {
  uploadFile,
  uploadMultipleFiles,
};