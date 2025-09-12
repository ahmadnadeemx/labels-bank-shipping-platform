// components/dashboard/UploadSection.js
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Download, FileText } from "lucide-react";
import Papa from "papaparse";

const TEMPLATE_HEADERS = [
  "sku", "product_name", "brand", "upc", 
  "quantity", "size", "color", "notes"
];

export default function UploadSection({ onUploadSuccess, uploadStatus }) {
  const [isDragging, setIsDragging] = useState(false);

  const downloadTemplate = () => {
    const sampleRow = [
      "SKU123", "Example Product", "LabelBrand", 
      "012345678905", "10", "M", "Black", "fragile"
    ];
    const csv = Papa.unparse({ fields: TEMPLATE_HEADERS, data: [sampleRow] });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "labelsbank_template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFile = useCallback((file) => {
    if (!file || !file.name.endsWith('.csv')) {
      alert("Please upload a valid CSV file");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const { data, meta } = results;
        const headers = meta.fields || [];
        const missing = TEMPLATE_HEADERS.filter((h) => !headers.includes(h));
        
        if (missing.length > 0) {
          alert(`Missing columns: ${missing.join(", ")}`);
          return;
        }

        onUploadSuccess({
          rows: data.length,
          fileName: file.name,
          data: data
        });
      },
      error: (err) => {
        alert("Failed to parse CSV: " + String(err));
      },
    });
  }, [onUploadSuccess]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
      e.target.value = null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-6 backdrop-blur-sm bg-white/80"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-sm">
          <Upload className="text-white" size={20} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Upload Your CSV</h2>
      </div>

      <div 
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragging 
            ? "border-indigo-400 bg-indigo-50/50 shadow-inner" 
            : "border-gray-300 hover:border-indigo-300 hover:bg-gray-50/50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <div className="max-w-md mx-auto">
          <motion.div 
            animate={isDragging ? { y: [0, -5, 0] } : {}}
            transition={{ duration: 0.5, repeat: isDragging ? Infinity : 0 }}
            className="p-3 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full inline-flex mb-4"
          >
            <FileText className="text-indigo-600" size={28} />
          </motion.div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            {isDragging ? "Drop your file here" : "Drag & drop your CSV file"}
          </h3>
          <p className="text-gray-500 mb-4">Or click to browse your files</p>
          <p className="text-sm text-gray-400">
            Supported format: CSV with required columns
          </p>
        </div>
        <input 
          id="file-input"
          type="file" 
          accept=".csv,text/csv" 
          onChange={handleFileInput} 
          className="hidden" 
          disabled={uploadStatus === "processing"}
        />
      </div>

      <div className="mt-6 flex items-center text-sm text-gray-500 bg-gray-50/50 p-3 rounded-lg">
        <span>Make sure your CSV includes all required columns: {TEMPLATE_HEADERS.join(", ")}</span>
      </div>

      <div className="mt-8">
        <motion.button
          whileHover={{ 
            boxShadow: "0 4px 14px rgba(99, 102, 241, 0.2)",
            transition: { duration: 0.2 }
          }}
          onClick={downloadTemplate}
          className="w-full py-3.5 bg-white border border-indigo-200 text-indigo-700 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-indigo-50/50 transition-colors shadow-sm"
        >
          <Download size={18} />
          Download Template
        </motion.button>
      </div>
    </motion.div>
  );
}