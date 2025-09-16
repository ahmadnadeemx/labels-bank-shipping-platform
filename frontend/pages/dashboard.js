"use client";
import { useState } from "react";
import UploadSection from "@/components/dashboard/UploadSection";
import StatusPanel from "@/components/dashboard/StatusPanel";
import InfoCards from "@/components/dashboard/InfoCards";
import SuccessModal from "@/components/dashboard/SuccessModal";
import MsgContact from "@/components/HomeComponents/MsgContact";

export default function Dashboard() {
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [fileData, setFileData] = useState(null);

  const handleUploadSuccess = (data) => {
    setFileData(data);
    setUploadStatus("uploaded");
    setShowSuccessModal(true);
  };

  const startProcessing = () => {
    setUploadStatus("processing");
    setShowSuccessModal(false);
  };  

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50">
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <UploadSection
              onUploadSuccess={handleUploadSuccess}
              uploadStatus={uploadStatus}
            />

            <StatusPanel
              uploadStatus={uploadStatus}
              fileData={fileData}
              onStartProcessing={startProcessing}
            />
          </div>
          <div className="space-y-8">
            <InfoCards />
          </div>
        </div>
      </main>
      <MsgContact />  
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        onStartProcessing={startProcessing}
      />
    </div>
  );
}









