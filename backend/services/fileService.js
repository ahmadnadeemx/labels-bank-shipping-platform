const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create storage engine for Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "labelsbank",
    resource_type: "auto",
    format: async (req, file) => {
      const ext = file.originalname.split(".").pop();
      return ext;
    },
    public_id: (req, file) => {
      return `file_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    },
  },
});

// File filter - only allow specific file types
const csvOnlyFilter = (req, file, cb) => {
  if (
    file.mimetype === "text/csv" ||
    file.mimetype === "application/vnd.ms-excel"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only CSV files are allowed as input."), false);
  }
};
const anyFileFilter = (req, file, cb) => {
  cb(null, true);
};
const pdfOnlyFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed as output."), false);
  }
};
// Multer configs
const uploadInput = multer({
  storage,
  fileFilter: csvOnlyFilter,
  limits: { fileSize: 50 * 1024 * 1024 },
});

const uploadOutput = multer({
  storage,
  fileFilter: anyFileFilter,
  limits: { fileSize: 200 * 1024 * 1024 },  
});

// Upload file to Cloudinary (alternative method if needed)
const uploadFileDirect = async (fileBuffer, fileName) => {
  try {
    const result = await cloudinary.uploader
      .upload_stream(
        {
          folder: "labelsbank",
          resource_type: "auto",
          public_id: `file_${Date.now()}_${Math.random()
            .toString(36)
            .substring(7)}`,
        },
        (error, result) => {
          if (error) throw error;
          return result;
        }
      )
      .end(fileBuffer);

    return result;
  } catch (error) {
    throw new Error(`File upload failed: ${error.message}`);
  }
};

// Delete file from Cloudinary
const deleteFile = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    throw new Error(`File deletion failed: ${error.message}`);
  }
};

module.exports = {
  uploadInput,
  uploadOutput,
  uploadFileDirect,
  deleteFile,
  cloudinary,
};
