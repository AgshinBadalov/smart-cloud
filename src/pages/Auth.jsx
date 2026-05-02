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
      toast.success("Login başarılı");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Register başarılı");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const google = async () => {
    try {
      const res = await signInWithPopup(auth, provider);
      toast.success("Google login ✔");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Smart Cloud ☁️</h1>
        <p>Login / Register</p>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn login btn btn-danger" onClick={login}>
          Login
        </button>
        <button className="btn register btn btn-success" onClick={register}>
          Register
        </button>
        <button className="btn google btn btn-warning" style={{display:'flex'}} onClick={google}>
          <FaGoogle /> Google
        </button>
      </div>
    </div>
  );
}

export default Auth;