import { useState } from "react";
import { classifyFile } from "../utils/classify";
import { storage } from "../firebase/firebase";
import { ref, uploadBytes } from "firebase/storage";
import { toast } from "react-toastify";

function Upload() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return toast.error("Dosya seç!");

    const folder = classifyFile(file);
    const storageRef = ref(storage, folder + file.name);

    try {
      await uploadBytes(storageRef, file);
      toast.success("Yüklendi 🚀");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="p-6">

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-orange-500 text-white px-4 py-2 rounded"
      >
        Upload
      </button>

    </div>
  );
}

export default Upload;