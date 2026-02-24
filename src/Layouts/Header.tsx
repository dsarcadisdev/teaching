import Navbar from "../Layouts/Navbar"
import LoginSignup from "../Components/LoginSignup";
import { Link } from "react-router-dom";
// import logo from "../assets/logo.png"; // Assicurati che il percorso sia corretto

export default function Header() {
    return (
        <header className="relative z-[110] min-h-[80px] flex items-center justify-around border-b-2 border-gray-800 bg-black px-10">
            <Link to="/" className="flex-shrink-0">
                <div className="border-2 border-white p-2 w-16 h-16 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">LOGO</span>
                </div>
            </Link>
            <Navbar />
            <LoginSignup />
        </header>
    );
}