import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { toast } from "react-toastify";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Kullanıcının giriş yapıp yapmadığını dinliyoruz
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    toast.success("Çıkış yapıldı");
    navigate("/");
  };

  return (
    <nav className="h-16 flex items-center justify-between px-6 bg-slate-900 border-b border-orange-500/20 shadow-lg sticky top-0 z-50">
      {/* SOL: Logo */}
      <Link to="/" style={{textDecoration:'none'}} className="text-xl font-bold text-orange-400 tracking-wide hover:text-orange-300 transition-colors">
        Smart Cloud ☁️
      </Link>

      {/* ORTA: Menü */}
      <div className="hidden md:flex items-center space-x-6">
        <Link to="/upload" style={{textDecoration:'none'}} className="text-slate-300 hover:text-white font-medium transition-colors">
          Dosya Yükleme
        </Link>
      </div>

      <div className="hidden md:flex items-center space-x-6">
        <Link to="/my-files" style={{textDecoration:'none'}} className="text-slate-300 hover:text-white font-medium transition-colors">
          Dosyalarım
        </Link>
      </div>
      <div className="hidden md:flex items-center space-x-6">
        <Link to='/analysis' style={{textDecoration:'none'}} className="text-slate-300 hover:text-white font-medium transition-colors">
          Analiz
        </Link>
      </div>

      {/* SAĞ: Auth Durumu */}
      <div>
        {user ? (
          <button 
            onClick={logout} 
            className="text-red-400 font-semibold hover:text-red-300 transition-colors duration-200"
          >
            Çıkış Yap
          </button>
        ) : (
          <Link 
            to="/auth" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200"
          >
            Giriş Yap
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;