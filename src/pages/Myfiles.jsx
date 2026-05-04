import { useEffect, useState } from "react";
import { S3Client, ListObjectsV2Command, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: import.meta.env.VITE_AWS_REGION,
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY,
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_KEY,
  },
});

function MyFiles() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    setLoading(true);
    const command = new ListObjectsV2Command({ Bucket: import.meta.env.VITE_AWS_BUCKET_NAME });
    const response = await s3Client.send(command);
    setFiles(response.Contents || []);
    setLoading(false);
  };

  useEffect(() => { fetchFiles(); }, []);

  const handleFileAction = async (key, action = "view") => {
    const command = new GetObjectCommand({ Bucket: import.meta.env.VITE_AWS_BUCKET_NAME, Key: key });
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
    
    if (action === "view") {
      window.open(signedUrl, "_blank");
    } else {
      const link = document.createElement('a');
      link.href = signedUrl;
      link.setAttribute('download', key.split('/').pop());
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  const deleteFile = async (key) => {
    if(!window.confirm("Bu dosyayı silmek istediğine emin misin?")) return;
    const command = new DeleteObjectCommand({ Bucket: import.meta.env.VITE_AWS_BUCKET_NAME, Key: key });
    await s3Client.send(command);
    fetchFiles();
  };

  return (
    <div className="p-8 min-h-screen bg-slate-950 text-white">
      <h1 className="text-3xl font-bold mb-8 border-b border-slate-700 pb-4">Dosyalarım 📂</h1>
      
      {loading ? (
        <div className="text-slate-400">Yükleniyor...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {files.map((file) => {
            // Dosya uzantısını al (örn: png, pdf, docx)
            const fileExtension = file.Key.split('.').pop().toUpperCase();
            const fileName = file.Key.split('/').pop();

            return (
              <div key={file.Key} style={{cursor:'pointer'}} className="bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-lg flex flex-col justify-between hover:border-orange-500 transition-all relative group overflow-hidden">
                
                {/* --- YENİ: SOL ÜSTTEKİ UZANTI ETİKETİ --- */}
                <div className="absolute top-3 left-3 bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md uppercase tracking-wider z-10">
                  {fileExtension}
                </div>

                {/* Üst Kısım: İsim ve Boyut (İsim etiket yüzünden sağa kaydırıldı) */}
                <div 
                  onClick={() => handleFileAction(file.Key, "view")} 
                  className="cursor-pointer mb-6 pt-6" // Etiket sığsın diye padding-top eklendi
                >
                  <div className="text-slate-200 font-medium truncate text-base mb-1 group-hover:text-orange-400 transition-colors">
                    {fileName}
                  </div>
                  <div className="text-slate-500 text-sm">
                    { (file.Size / 1024).toFixed(2) } KB
                  </div>
                </div>

                {/* Alt Kısım: Aksiyonlar */}
                <div className="flex gap-2 justify-between">
                  <button 
                    onClick={() => handleFileAction(file.Key, "view")} 
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-xs py-2 rounded-lg transition"
                  >
                    Görüntüle
                  </button>
                  <button 
                    onClick={() => handleFileAction(file.Key, "download")} 
                    className="flex-1 bg-blue-700 hover:bg-blue-600 text-xs py-2 rounded-lg transition"
                  >
                    İndir
                  </button>
                  <button 
                    onClick={() => deleteFile(file.Key)} 
                    className="bg-red-950/50 hover:bg-red-700 text-red-200 px-3.5 py-2 rounded-lg transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyFiles;