import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase";

import Upload from "../components/Upload";

function Home() {
  const [user, setUser] = useState("");

  useEffect(() => {
    onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u.email || u.displayName);
      }
    });
  }, []);

  return (
    <>
      {" "}
      <div className="p-6 text-xl">
         Hoşgeldin, <span className="text-orange-400">{user}</span>
      </div>
      <div>
        <Upload />
      </div>
    </>
  );
}

export default Home;
