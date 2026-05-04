import { useState } from "react";
import { classifyFile } from "../utils/classify";
import { toast } from "react-toastify";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// 1. AWS S3 İstemcisini .env dosyasındaki şifrelerimizle kuruyoruz
const s3Client = new S3Client({
  region: import.meta.env.VITE_AWS_REGION,
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY,
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_KEY,
  },
});

function Upload() {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

 const handleUpload = async () => {
    if (!file) return toast.error("Lütfen önce bir dosya seçin!");
    
    setIsUploading(true);
    
    // 1. Dosyayı ArrayBuffer formatına çeviriyoruz (Bu, hatayı %100 çözer)
    const arrayBuffer = await file.arrayBuffer();
    
    const folder = classifyFile(file); 
    const fileName = folder + file.name;

    // 2. AWS'ye göndereceğimiz paketi hazırlıyoruz
    const command = new PutObjectCommand({
      Bucket: import.meta.env.VITE_AWS_BUCKET_NAME,
      Key: fileName,
      Body: arrayBuffer, // Burada 'file' yerine 'arrayBuffer' kullanıyoruz
      ContentType: file.type,
    });

    try {
      await s3Client.send(command);
      
      toast.success("Dosya başarıyla yüklendi 🚀");
      setFile(null); 
    } catch (err) {
      console.error(err);
      toast.error("Yükleme hatası: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };
  return (
    <div className="w-full p-6 bg-slate-800/40 border border-slate-700 rounded-2xl shadow-xl">
      <h2 className="text-xl font-semibold text-slate-200 mb-4">AWS S3 Dosya Yükle</h2>
      
      <div className="flex flex-col items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-600 border-dashed rounded-xl cursor-pointer bg-slate-900/50 hover:bg-slate-800/80 hover:border-orange-500 transition-all duration-300">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-10 h-10 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            <p className="mb-2 text-sm text-slate-400">
              <span className="font-semibold text-orange-400">Yüklemek için tıklayın</span> veya sürükleyin
            </p>
            <p className="text-xs text-slate-500">
              {file ? (
                <span className="text-emerald-400 font-medium">Seçilen: {file.name}</span>
              ) : (
                "Desteklenen formatlar: Resim, PDF, Video, JSON"
              )}
            </p>
          </div>
          <input 
            type="file" 
            className="hidden" 
            onChange={(e) => setFile(e.target.files[0])} 
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleUpload}
          disabled={isUploading}
          className={`px-6 py-2.5 rounded-lg font-semibold text-white transition-colors duration-200 ${
            isUploading ? "bg-slate-600 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
          }`}
        >
          {isUploading ? "AWS'ye Yükleniyor..." : "Buluta Gönder"}
        </button>
      </div>
    </div>
  );
}

export default Upload;