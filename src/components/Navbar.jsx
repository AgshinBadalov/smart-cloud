import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
/*import { toast } from "react-toastify";*/
import { toast } from "react-toastify";

function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    toast.success("Logout başarılı");
    navigate("/auth");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">Smart Cloud ☁️</div>
      <div onClick={logout} className="navbar-right">
        Logout
      </div>
    </div>
  );
}

export default Navbar;
