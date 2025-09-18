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
    resource_type: "auto", // This allows all file types including CSV
    format: async (req, file) => {
      // Get file extension
      const ext = file.originalname.split(".").pop();
      return ext;
    },
    public_id: (req, file) => {
      // Generate unique filename
      return `file_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    },
  },
});

// File filter - only allow specific file types
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/zip",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only CSV, PDF, DOCX, and ZIP files are allowed."
      ),
      false
    );
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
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
  upload,
  uploadFileDirect,
  deleteFile,
  cloudinary,
};
