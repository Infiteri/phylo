import { Home, Book, UserCircle } from "lucide-react";
import { useState } from "react";
import { vars } from "../utils/vars";
import { useNavigate } from "react-router-dom";

function NavIcon({ icon: Icon, size = 30, to }) {
    const [hovered, setHovered] = useState(false);
    const navigate = useNavigate();

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => navigate(to)}
            style={{
                padding: "8px",
                cursor: "pointer",
                transform: hovered ? "scale(1.5) translateY(0px)" : "scale(1) translateY(0)",
                filter: hovered
                    ? "drop-shadow(0 8px 16px rgba(0,0,0,0.25)) drop-shadow(0 2px 4px rgba(0,0,0,0.15))"
                    : "drop-shadow(0 0px 0px rgba(0,0,0,0))",
                transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease",
            }}
        >
            <Icon size={size} color="var(--icon-color)" strokeWidth={2.5} />
        </div>
    );
}
export default function Topbar() {
    return (
        <div className={`flex flex-row justify-between p-5 shadow-2xl backdrop-blur${vars.background_blur_size} z-50 relative`}>
            <NavIcon icon={Home} to="/" />
            <NavIcon icon={Book} to="/writing?mode=new" />
            <NavIcon icon={UserCircle} to="/account" />
        </div>
    );
}