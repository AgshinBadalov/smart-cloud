import React, { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const provider = new GoogleAuthProvider();

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Giriş başarılı!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Kayıt başarılı!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const google = async () => {
    try {
      await signInWithPopup(auth, provider);
      toast.success("Google ile giriş yapıldı ✔");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
      <div className="w-full max-w-md p-8 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700 shadow-2xl text-center">
        <h1 className="text-3xl font-bold text-orange-400 mb-2">Smart Cloud </h1>
        <p className="text-slate-400 mb-8">Sisteme Giriş Yap veya Kayıt Ol</p>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="E-posta adresi"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-600 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
          />
          <input
            type="password"
            placeholder="Şifre"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-600 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
          />
          
          <div className="flex gap-3 pt-2">
            <button 
              onClick={login}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Giriş Yap
            </button>
            <button 
              onClick={register}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Kayıt Ol
            </button>
          </div>

          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-slate-600"></div>
            <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">veya</span>
            <div className="flex-grow border-t border-slate-600"></div>
          </div>

          <button 
            onClick={google}
            className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg border border-slate-600 transition-colors"
          >
            <FaGoogle className="text-orange-400" /> Google ile Devam Et
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;