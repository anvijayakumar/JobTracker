import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  const userName = localStorage.getItem("name") || "User";

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Hi, {userName}👋</h1>
      </div>

      <button
        onClick={handleLogout}
        className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
