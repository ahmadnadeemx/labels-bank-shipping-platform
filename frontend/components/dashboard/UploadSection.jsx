import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Download, FileText, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const TEMPLATE_HEADERS = [
  "FromName", "FromCompany", "FromStreet", "FromStreet2", "FromCity",
  "FromState", "FromZip", "FromPhone", "ToName", "ToCompany", "ToStreet",
  "ToStreet2", "ToCity", "ToState", "ToZip", "ToPhone", "Weight", "Length",
  "Width", "Height", "Description", "Reference1", "Reference2", "Signature", "Sataurday"
];

export default function UploadSection({ onFileUpload, isLoading }) {
  const [isDragging, setIsDragging] = useState(false);

  const downloadTemplate = () => {
    // Create a sample CSV with headers and one empty row
    const csvContent = TEMPLATE_HEADERS.join(",") + "\n" + 
                      TEMPLATE_HEADERS.map(() => "").join(",");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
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
    if (!file) {
      alert("Please select a file");
      return;
    }

    // Check if file is CSV
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
      alert("Please upload a CSV file only");
      return;
    }

    // Check file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      alert("File size must be less than 50MB");
      return;
    }

    onFileUpload(file);
  }, [onFileUpload]);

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
      const file = e.dataTransfer.files[0];
      
      // Validate dropped file is CSV
      if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
        toast.error("Please drop a CSV file only");
        return;
      }
      
      handleFile(file);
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
      className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
          <Upload className="text-white" size={20} />
        </div>
        <h2 className="text-xl font-semibold text-slate-800">
          Upload Your CSV File
        </h2>
      </div>

      <div
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? "border-indigo-400 bg-indigo-50 scale-[1.01] shadow-md"
            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
        } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isLoading && document.getElementById("file-input").click()}
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-indigo-500 mb-4" size={32} />
            <p className="text-slate-600">Processing your file...</p>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full inline-flex mb-4">
              <FileText className="text-white" size={28} />
            </div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              {isDragging ? "Drop your CSV file here" : "Drag & drop your CSV file"}
            </h3>
            <p className="text-slate-500 mb-4">Or click to browse your files</p>
            <p className="text-sm text-slate-400">
              Supported format: CSV only (Max 50MB)
            </p>
          </div>
        )}
        <input
          id="file-input"
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileInput}
          className="hidden"
          disabled={isLoading}
        />
      </div>

      <div className="mt-6">
        <p className="text-sm text-slate-600 mb-4">
          Your CSV file must include these exact column headers:
        </p>
        <div className="bg-slate-50 rounded-lg p-4 max-h-32 overflow-y-auto">
          <code className="text-xs text-slate-700">
            {TEMPLATE_HEADERS.join(", ")}
          </code>
        </div>
      </div>

      <div className="mt-6">
        <motion.button
          whileHover={{
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)",
            transition: { duration: 0.2 },
          }}
          onClick={downloadTemplate}
          disabled={isLoading}
          className="w-full py-3 bg-white border border-indigo-500 text-indigo-600 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Download size={18} />
          Download CSV Template
        </motion.button>
      </div>
    </motion.div>
  );
}