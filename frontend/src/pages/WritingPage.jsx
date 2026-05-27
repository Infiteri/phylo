import { useNavigate, useSearchParams } from 'react-router-dom';
import Background from '../components/Background';
import Topbar from '../components/Topbar';
import ReadmeEditor from '../components/ReadmeEditor';
import { useEffect, useState } from 'react';
import { DB_URL, vars } from '../utils/vars';
import { Plus } from 'lucide-react';

function CreateWritingNameModal({ isOpen, onClose, onCreate }) {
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

function HandleNewMode() {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(true);
    const [loading, setLoading] = useState(false);

    const user = localStorage.getItem("user");

    if (!user) {
        navigate("/account");
        return null;
    }

    async function handleCreateWriting(title) {
        setLoading(true);
        try {
            const userData = JSON.parse(user);
            const result = await fetch(DB_URL + "/api/v1/writing/create?name=" + encodeURIComponent(title), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });

            if (result.status === 200) {
                const writing = await result.json();
                navigate(`/writing?mode=edit&name=${encodeURIComponent(title)}`);
            } else {
                console.error("Failed to create writing");
            }
        } catch (error) {
            console.error("Error creating writing:", error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div>
                <Background />
                <Topbar />
                <div className="fixed inset-0 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <Background />
            <Topbar />
            <CreateWritingNameModal
                isOpen={showModal}
                onClose={() => navigate("/")}
                onCreate={handleCreateWriting}
            />
        </div>
    );
}

function HandleEditMode({ name }) {
    const [content, setContent] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadContent() {
            try {
                const user = JSON.parse(localStorage.getItem("user"));
                const response = await fetch(DB_URL + `/api/v1/writing/read?name=${encodeURIComponent(name)}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(user),
                });

                if (response.ok) {
                    const fileContent = await response.text();
                    setContent(fileContent);
                } else {
                    setContent("");
                }
            } catch (error) {
                console.error("Error fetching writing:", error);
                setContent("");
            }
        }

        loadContent();
    }, [name]);

    async function handleSave(updatedContent) {
        try {
            const user = JSON.parse(localStorage.getItem("user"));
            const response = await fetch(DB_URL + `/api/v1/writing/update-content?name=${encodeURIComponent(name)}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user, content: updatedContent }),
            });

            if (response.ok) {
            } else {
                console.error("Failed to save writing:", response.status);
            }
        } catch (error) {
            console.error("Error saving writing:", error);
        }
    }

    if (content === null) return <div>Loading...</div>;

    return (
        <div>
            <Background />
            <Topbar />
            <div className="max-w-9xl mx-auto p-8">
                <ReadmeEditor initialContent={content} onSave={handleSave} onCancel={() => navigate("/")} />
            </div>
        </div>
    );
}

export default function WritingPage() {
    const [searchParams] = useSearchParams();
    const mode = searchParams.get('mode');
    const name = searchParams.get('name');

    switch (mode) {
        case "new":
            return <HandleNewMode />;
        case "edit":
            return <HandleEditMode name={name} />;
        default:
            return <HandleNewMode />;
    }
}