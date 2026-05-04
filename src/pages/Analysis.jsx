import { useEffect, useState } from "react";
import {
  S3Client,
  ListObjectsV2Command,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import {
  RekognitionClient,
  DetectLabelsCommand,
} from "@aws-sdk/client-rekognition";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// S3 İstemcisi
const s3Client = new S3Client({
  region: import.meta.env.VITE_AWS_REGION,
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY,
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_KEY,
  },
});

// Rekognition İstemcisi
const rekognitionClient = new RekognitionClient({
  region: "eu-central-1",
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY,
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_KEY,
  },
});

function Analysis() {
  const [files, setFiles] = useState([]);
  const [analysisResults, setAnalysisResults] = useState({});
  const [fileUrls, setFileUrls] = useState({});
  const [loading, setLoading] = useState(true);
  const [analyzingStates, setAnalyzingStates] = useState({});
  
  // YENİ: Arama çubuğu için state
  const [searchTerm, setSearchTerm] = useState("");

  const fetchFiles = async () => {
    try {
      const command = new ListObjectsV2Command({
        Bucket: import.meta.env.VITE_AWS_BUCKET_NAME,
      });
      const response = await s3Client.send(command);
      const fetchedFiles = response.Contents || [];
      setFiles(fetchedFiles.filter((f) => f.Key.match(/\.(jpg|jpeg|png)$/i)));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const labelMap = {
    Computer: "Bilgisayar",
    Electronics: "Elektronik",
    Pc: "Kişisel Bilgisayar",
    Graphics: "Grafik",
    Text: "Metin",
    Person: "İnsan",
    Car: "Araba",
    Nature: "Doğa",
    Building: "Bina",
    Outdoors: "Dış Mekan",
    Indoor: "İç Mekan",
    Sky: "Gökyüzü",
    Tree: "Ağaç",
    Water: "Su",
    Food: "Yemek",
    Clothing: "Kıyafet",
  };

  const analyzeImage = async (key) => {
    setAnalyzingStates((prev) => ({ ...prev, [key]: true }));
    try {
      const getCommand = new GetObjectCommand({
        Bucket: import.meta.env.VITE_AWS_BUCKET_NAME,
        Key: key,
      });
      const s3Response = await s3Client.send(getCommand);
      const byteArray = await s3Response.Body.transformToByteArray();

      const detectCommand = new DetectLabelsCommand({
        Image: { Bytes: byteArray },
        MaxLabels: 5,
      });

      const response = await rekognitionClient.send(detectCommand);

      const translatedLabels = response.Labels.map((l) => {
        return labelMap[l.Name] || l.Name;
      });

      setAnalysisResults((prev) => ({ ...prev, [key]: translatedLabels }));

      const signedUrl = await getSignedUrl(s3Client, getCommand, {
        expiresIn: 300,
      });
      setFileUrls((prev) => ({ ...prev, [key]: signedUrl }));
    } catch (err) {
      console.error("Analiz hatası:", err);
      alert("Analiz başarısız: " + err.message);
    } finally {
      setAnalyzingStates((prev) => ({ ...prev, [key]: false }));
    }
  };

  // YENİ: Filtreleme Mantığı
  const filteredFiles = files.filter((file) => {
    if (!searchTerm) return true;
    const labels = analysisResults[file.Key] || [];
    return labels.some((label) =>
      label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="p-8 min-h-screen bg-slate-950 text-white">
      <h1 className="text-3xl font-bold mb-8 border-b border-slate-700 pb-4">
        Yapay Zeka Analizi 🤖
      </h1>

      {/* YENİ: Arama Çubuğu */}
      <input
        type="text"
        placeholder="Etiketlerde ara (örn: Araba, Bina...)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full mb-8 p-4 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
      />

      {loading ? (
        <div className="text-slate-400">Dosyalar Yükleniyor...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* files yerine filteredFiles kullandık */}
          {filteredFiles.map((file) => (
            <div
              key={file.Key}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg flex gap-6 hover:border-orange-500 transition-all items-start overflow-hidden relative"
            >
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-orange-400 font-semibold truncate text-lg mb-2">
                    {file.Key.split("/").pop()}
                  </h3>
                  <div className="text-slate-500 text-sm mb-6">
                    {(file.Size / 1024).toFixed(2)} KB
                  </div>
                </div>

                {!analysisResults[file.Key] ? (
                  <button
                    disabled={analyzingStates[file.Key]}
                    onClick={() => analyzeImage(file.Key)}
                    className={`w-full py-2.5 rounded-xl font-bold transition text-sm ${
                      analyzingStates[file.Key]
                        ? "bg-slate-700 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-500"
                    }`}
                  >
                    {analyzingStates[file.Key]
                      ? "Yapay Zeka İşliyor... "
                      : "Görseli Analiz Et"}
                  </button>
                ) : (
                  <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                    <p className="text-sm text-slate-400 mb-3">
                      Tespit Edilenler:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {analysisResults[file.Key].map((label, i) => (
                        <span
                          key={i}
                          className="bg-orange-500/10 text-orange-300 text-xs px-3 py-1 rounded-full border border-orange-500/20 font-medium"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="w-40 h-40 flex-shrink-0 bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
                {fileUrls[file.Key] ? (
                  <img
                    src={fileUrls[file.Key]}
                    alt="Önizleme"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600 text-center p-3 text-xs">
                    Analiz sonrası önizleme görünür
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Analysis;