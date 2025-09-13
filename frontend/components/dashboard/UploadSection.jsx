// components/dashboard/UploadSection.js
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Download, FileText } from "lucide-react";
import Papa from "papaparse";

const TEMPLATE_HEADERS = [
   "FromName",
      "FromCompany",
      "FromStreet",
      "FromStreet2",
      "FromCity",
      "FromState",
      "FromZip",
      "FromPhone",
      "ToName",
      "ToCompany",
      "ToStreet",
      "ToStreet2",
      "ToCity",
      "ToState",
      "ToZip",
      "ToPhone",
      "Weight",
      "Length",
      "Width",
      "Height",
      "Description",
      "Reference1",
      "Reference2",
      "Signature",
      "Sataurday",
];

export default function UploadSection({ onUploadSuccess, uploadStatus }) {
  const [isDragging, setIsDragging] = useState(false);

  const downloadTemplate = () => {
    const csv = Papa.unparse({ fields: TEMPLATE_HEADERS,});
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

  const handleFile = useCallback(
    (file) => {
      if (!file || !file.name.endsWith(".csv")) {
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
            data: data,
          });
        },
        error: (err) => {
          alert("Failed to parse CSV: " + String(err));
        },
      });
    },
    [onUploadSuccess]
  );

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
      className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
          <Upload className="text-white" size={20} />
        </div>
        <h2 className="text-xl font-semibold text-slate-800">
          Upload Your CSV
        </h2>
      </div>

      <div
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? "border-indigo-400 bg-indigo-50 scale-[1.01] shadow-md"
            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("file-input").click()}
      >
        <div className="max-w-md mx-auto">
          <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full inline-flex mb-4">
            <FileText className="text-white" size={28} />
          </div>
          <h3 className="text-lg font-medium text-slate-800 mb-2">
            {isDragging ? "Drop your file here" : "Drag & drop your CSV file"}
          </h3>
          <p className="text-slate-500 mb-4">Or click to browse your files</p>
          <p className="text-sm text-slate-400">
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

      <div className="mt-6 flex items-center text-sm text-slate-500">
        <span>
          Make sure your CSV includes all required columns:{" "}
          {TEMPLATE_HEADERS.join(", ")}
        </span>
      </div>

      <div className="mt-8">
        <motion.button
          whileHover={{
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)",
            transition: { duration: 0.2 },
          }}
          onClick={downloadTemplate}
          className="w-full py-3 bg-white border border-indigo-500 text-indigo-600 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors cursor-pointer"
        >
          <Download size={18} />
          Download Template 
        </motion.button>
      </div>
    </motion.div>
  );
}
