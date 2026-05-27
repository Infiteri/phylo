import { useEffect, useState } from "react";
import { LogOut, Plus, UserCircle } from "lucide-react";
import Topbar from "../components/Topbar";
import Background from "../components/Background";
import { DB_URL, vars } from "../utils/vars";
import WaveText from "../components/WaveText";
import WritingList from "../components/WritingList";
import ReadmeRenderer from "../components/ReadmeRenderer";

const SHAKE_DISTANCE = 100;
const SHAKE_REDUCED_DISTANCE = 2;
const SHAKE_DURATION = ".3s";

function NoAccountView({ onLogin }) {
    const [hovered, setHovered] = useState(false);
    const [shake, setShake] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showCreateAccount, setShowCreateAccount] = useState(false);

    const theme = {
        radius: "rounded-xl",
        border: "border border-gray-200",
        inputPadding: "px-5 py-4",
        fontSize: "text-base",
        labelStyle: "text-[11px] font-medium tracking-widest uppercase text-gray-400 mb-4",
        noFieldHover: '#E84040',
        oneFieldHover: '#F5C542',
        allFieldHover: '#4CAF7D'
    };

    async function handleLoginClickButton() {
        if (username === "" || password === "") {
            setShake(true)
            return
        }

        const result = await fetch(DB_URL + "/api/v1/user/login", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ username, password }),
        });

        if (result.status === 200) {
            const json = await result.json();
            const { password, ...rest } = json;
            localStorage.setItem("user", JSON.stringify(rest));
            onLogin(json)
        } else {
            localStorage.setItem("user", null);
            setShake(true)
        }
    }

    async function handleCreateAccount() {
        if (username === "" || password === "") {
            setShake(true)
            return
        }


        const result = await fetch(DB_URL + "/api/v1/user/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (result.status === 200) {
            const json = await result.json();
            const { password, ...rest } = json;
            localStorage.setItem("user", JSON.stringify(rest));
            onLogin(json)
        } else {
            setShake(true)
        }
    }

    function getColorOnHover() {
        if (username === "" && password === "") return theme.noFieldHover;
        if (username === "" || password === "") return theme.oneFieldHover;
        return theme.allFieldHover;
    }

    function switchToCreateAccountView() {
        setShowCreateAccount(true);
    }

    function switchToLoginView() {
        setShowCreateAccount(false);
        setUsername("");
        setPassword("");
    }

    return (
        <div>
            <Background />
            <Topbar />

            <div className="fixed inset-0 flex items-center justify-center scale-125">
                <div className={`flex flex-col items-center gap-4 ${theme.radius} ${theme.border} shadow-lg px-14 py-16 min-w-115 backdrop-blur${vars.background_blur_size} bg-white/10`}>

                    <div
                        className={shake ? "shake" : ""}
                        onAnimationEnd={() => setShake(false)}
                    >
                        <div style={{ position: "relative", width: 56, height: 56, cursor: "pointer" }}>
                            <UserCircle size={56} color="#111" strokeWidth={1.2}
                                style={{ position: "absolute", transition: "opacity 1s ease", opacity: hovered ? 0 : 1 }}
                            />
                            <UserCircle size={56} color={getColorOnHover()} strokeWidth={1.2}
                                style={{ position: "absolute", transition: "opacity 1s ease", opacity: hovered ? 1 : 0 }}
                            />
                        </div>
                    </div>

                    <div style={{ height: "8px" }} />

                    {!showCreateAccount ? (
                        <>
                            <div className="w-full">
                                <p className={theme.labelStyle}>Username</p>
                                <input name="username" placeholder="vaughn"
                                    onChange={e => setUsername(e.target.value)}
                                    className={`w-full ${theme.radius} ${theme.border} ${theme.inputPadding} ${theme.fontSize} outline-none text-gray-900`} />
                            </div>

                            <div className="w-full">
                                <p className={theme.labelStyle}>Password</p>
                                <input name="password" type="password"
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••" className={`w-full ${theme.radius} ${theme.border} ${theme.inputPadding} ${theme.fontSize} outline-none text-gray-900`} />
                            </div>

                            <button
                                className={`w-full mt-2 ${theme.radius} border border-gray-900 ${theme.inputPadding} ${theme.fontSize} font-semibold tracking-wide cursor-pointer transition-colors duration-200 slide-fill`}
                                style={{ color: hovered ? "white" : "#111", '--sign-button-slide-degree': '-20deg' }}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                onClick={() => handleLoginClickButton()}
                            >
                                sign in
                            </button>

                            <button className="group relative mt-2 px-4 py-1.5 text-sm font-light tracking-wide text-gray-400 hover:text-gray-900 transition-all duration-300"
                                onClick={() => switchToCreateAccountView()}>
                                new account
                                <span className="absolute -bottom-0.5 left-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:left-1/4 transition-all duration-300"></span>
                                <span className="absolute -bottom-0.5 right-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:right-1/4 transition-all duration-300"></span>
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="w-full">
                                <p className={theme.labelStyle}>Username</p>
                                <input name="username" placeholder="choose a username"
                                    onChange={e => setUsername(e.target.value)}
                                    className={`w-full ${theme.radius} ${theme.border} ${theme.inputPadding} ${theme.fontSize} outline-none text-gray-900`} />
                            </div>

                            <div className="w-full">
                                <p className={theme.labelStyle}>Password</p>
                                <input name="password" type="password"
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="create a password" className={`w-full ${theme.radius} ${theme.border} ${theme.inputPadding} ${theme.fontSize} outline-none text-gray-900`} />
                            </div>

                            <button
                                className={`w-full mt-2 ${theme.radius} border border-gray-900 ${theme.inputPadding} ${theme.fontSize} font-semibold tracking-wide cursor-pointer transition-colors duration-200 slide-fill`}
                                style={{ color: hovered ? "white" : "#111", '--sign-button-slide-degree': '-20deg' }}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                onClick={() => handleCreateAccount()}
                            >
                                create account
                            </button>

                            <button className="group relative mt-2 px-4 py-1.5 text-sm font-light tracking-wide text-gray-400 hover:text-gray-900 transition-all duration-300"
                                onClick={() => switchToLoginView()}>
                                back to login
                                <span className="absolute -bottom-0.5 left-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:left-1/4 transition-all duration-300"></span>
                                <span className="absolute -bottom-0.5 right-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:right-1/4 transition-all duration-300"></span>
                            </button>
                        </>
                    )}
                </div>
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20%       { transform: translateX(-${SHAKE_DISTANCE}px); }
                    40%       { transform: translateX(${SHAKE_DISTANCE}px); }
                    60%       { transform: translateX(-${SHAKE_REDUCED_DISTANCE}px); }
                    80%       { transform: translateX(${SHAKE_REDUCED_DISTANCE}px); }
                }
                .shake { animation: shake ${SHAKE_DURATION} ease; }
            `}</style>
        </div>
    );
}

function CreateWritingModal({ isOpen, onClose, onCreate }) {
    const [title, setTitle] = useState("");
    const [shake, setShake] = useState(false);
    const [hovered, setHovered] = useState(false);

    const theme = {
        radius: "rounded-xl",
        border: "border border-gray-200",
        inputPadding: "px-5 py-4",
        fontSize: "text-base",
        labelStyle: "text-[11px] font-medium tracking-widest uppercase text-gray-400 mb-4",
    };

    if (!isOpen) return null;

    function handleCreate() {
        if (title.trim() === "") {
            setShake(true);
            return;
        }
        onCreate(title);
        setTitle("");
        onClose();
    }

    return (
        <>
            <div
                className="fixed inset-0 backdrop-blur-sm z-40"
                onClick={onClose}
            />

            <div className="fixed inset-0 flex items-center justify-center z-50 scale-125">
                <div
                    className={`flex flex-col items-center gap-4 ${theme.radius} ${theme.border} shadow-lg px-14 py-16 min-w-115 backdrop-blur${vars.background_blur_size} bg-white/10`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className={shake ? "shake" : ""} onAnimationEnd={() => setShake(false)}>
                        <div style={{ position: "relative", width: 56, height: 56 }}>
                            <Plus size={56} color="#111" strokeWidth={1.2}
                                style={{ position: "absolute", transition: "opacity 1s ease", opacity: hovered ? 0 : 1 }}
                            />
                            <Plus size={56} color={title === "" ? "#FF0000" : "#00FF00"} strokeWidth={1.2}
                                style={{ position: "absolute", transition: "opacity 1s ease", opacity: hovered ? 1 : 0 }}
                            />
                        </div>
                    </div>

                    <div style={{ height: "8px" }} />

                    <div className="w-full">
                        <p className={theme.labelStyle}>Title</p>
                        <input
                            name="title"
                            placeholder="enter a title..."
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className={`w-full ${theme.radius} ${theme.border} ${theme.inputPadding} ${theme.fontSize} outline-none text-gray-900`}
                        />
                    </div>

                    <button
                        className={`w-full mt-2 ${theme.radius} border border-gray-900 ${theme.inputPadding} ${theme.fontSize} font-semibold tracking-wide cursor-pointer transition-colors duration-200 slide-fill`}
                        style={{ color: hovered ? "white" : "#111", '--sign-button-slide-degree': '-20deg' }}
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        onClick={handleCreate}
                    >
                        create
                    </button>

                    <button className="group relative mt-2 px-4 py-1.5 text-sm font-light tracking-wide text-gray-400 hover:text-gray-900 transition-all duration-300"
                        onClick={onClose}>
                        cancel
                        <span className="absolute -bottom-0.5 left-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:left-1/4 transition-all duration-300"></span>
                        <span className="absolute -bottom-0.5 right-1/2 w-0 h-px bg-gray-900 group-hover:w-1/2 group-hover:right-1/4 transition-all duration-300"></span>
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20%       { transform: translateX(-10px); }
                    40%       { transform: translateX(10px); }
                    60%       { transform: translateX(-5px); }
                    80%       { transform: translateX(5px); }
                }
                .shake { animation: shake 0.3s ease; }
            `}</style>
        </>
    );
}

// Update your LoggedInView component
function LoggedInView({ onLogout }) {
    const userData = localStorage.getItem("user");
    const [createModal, setCreateModal] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    function handleLogout() {
        localStorage.removeItem("user");
        onLogout();
    }

    async function handleCreateNew(title) {
        const userData = localStorage.getItem("user");
        const user = JSON.parse(userData);

        const result = await fetch(DB_URL + "/api/v1/writing/create?name=" + encodeURIComponent(title), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
        });

        if (result.status === 200) {
            const writing = await result.json();
            setRefreshKey(prev => prev + 1);
        }
    }

    const userJson = JSON.parse(userData);

    return (
        <div>
            <Background />
            <Topbar />

            <div className="flex justify-center p-5 text-5xl font-thin">
                <h1>you are <WaveText className="font-bold" text={userJson.username} delay={0.7} amplitude={5} /></h1>
            </div>

            <WritingList user={userJson} refreshTrigger={refreshKey} />

            <div className={`fixed bottom-10 left-10 w-16 h-16 items-center rounded-lg flex justify-center backdrop-blur${vars.background_blur_size} cursor-pointer hover:bg-white/20 transition-colors`}>
                <LogOut onClick={() => handleLogout()} size={24} />
            </div>

            <div
                className={`fixed bottom-10 right-10 w-16 h-16 items-center rounded-lg flex justify-center backdrop-blur${vars.background_blur_size} cursor-pointer hover:bg-white/20 transition-colors`}
                onClick={() => setCreateModal(true)}
            >
                <Plus size={24} />
            </div>

            {/* Modal */}
            <CreateWritingModal
                isOpen={createModal}
                onClose={() => setCreateModal(false)}
                onCreate={handleCreateNew}
            />
        </div>
    );
}

export default function AccountPage() {
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem("user");
        if (user !== null) setLoggedIn(true);
    }, []);

    return loggedIn
        ? <LoggedInView onLogout={() => setLoggedIn(false)} />
        : <NoAccountView onLogin={() => setLoggedIn(true)} />;
}