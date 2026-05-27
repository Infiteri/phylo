import { formatDistanceToNow } from "date-fns";
import { DB_URL, vars } from "../utils/vars";
import { ArrowDown, ArrowRight, Edit, Trash } from "lucide-react";
import { useState } from "react";
import ReadmeRenderer from "./ReadmeRenderer";
import { useNavigate } from "react-router-dom";

export default function Writing({ data, onDelete = () => { } }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const navig = useNavigate()

    function formatRelativeTime(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffSecs = Math.floor(diffMs / 1000);
        const diffMins = Math.floor(diffSecs / 60);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffSecs < 60) {
            return `${diffSecs}s`;
        } else if (diffMins < 60) {
            return `${diffMins}m`;
        } else if (diffHours < 24) {
            return `${diffHours}h`;
        } else if (diffDays < 7) {
            return `${diffDays}d`;
        } else {
            return date.toLocaleDateString();
        }
    }

    function handleDeleteClick() {
        setShowDeleteModal(true);
    }

    function confirmDelete() {
        onDelete(data.user.id, data.name);
        setShowDeleteModal(false);
    }

    function formatDateDMY(dateString) {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}/${month}/${year} ${hours}:${minutes}`;
    }

    async function handleArrowClick() {
        if (showContent) {
            setShowContent(false);
            return;
        }

        setLoading(true);
        try {
            const user = JSON.parse(localStorage.getItem("user"));

            const response = await fetch(DB_URL + `/api/v1/writing/read?name=${encodeURIComponent(data.name)}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user),
            });

            if (response.ok) {
                const fileContent = await response.text();
                setContent(fileContent);
                setShowContent(true);
            } else {
                console.error("Failed to fetch writing content");
                setContent("Failed to load content");
                setShowContent(true);
            }
        } catch (error) {
            console.error("Error fetching writing:", error);
            setContent("Error loading content");
            setShowContent(true);
        } finally {
            setLoading(false);
        }
    }

    function handleEdit() {
        navig(`/writing?mode=edit&name=${data.name}`)
    }

    return (
        <div className="w-full">
            <div className={`w-full rounded-xl bg-white/55 backdrop-blur${vars.background_blur_size} overflow-hidden`}>
                <div className="p-5 flex justify-between">
                    {showDeleteModal && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                            <div className="bg-white rounded-xl p-6 max-w-sm w-full mx-4">
                                <h3 className="text-lg font-semibold mb-2">Delete Writing</h3>
                                <p className="text-gray-600 mb-6">
                                    Say you swear you wanna delete "{data.name}"? Cannot be undone.
                                </p>
                                <div className="flex gap-3 justify-end">
                                    <button
                                        onClick={() => setShowDeleteModal(false)}
                                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmDelete}
                                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    <h1 className="font-bold text-3xl">
                        {data.name}
                    </h1>

                    <div className="flex flex-row items-center gap-2">
                        <div className="text-m text-gray-900">
                            {formatDateDMY(data.dateCreated)} → {formatRelativeTime(data.dateModified)}
                        </div>
                        {showContent ? (
                            <ArrowDown
                                size={25}
                                onClick={handleArrowClick}
                                className="cursor-pointer hover:opacity-70 transition-opacity"
                            />
                        ) : (
                            <ArrowRight
                                size={25}
                                onClick={handleArrowClick}
                                className="cursor-pointer hover:opacity-70 transition-opacity"
                            />
                        )}
                        <Trash
                            size={25}
                            onClick={() => handleDeleteClick()}
                            className="cursor-pointer hover:opacity-70 transition-opacity"
                        />

                        <Edit size={25}
                            onClick={() => handleEdit()}
                            className="cursor-pointer hover:opacity-70 transition-opacity"
                        />
                    </div>
                </div>

                <div
                    className={`transition-all duration-500 ease-in-out ${showContent ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                >
                    <div className="border-t border-white/20">
                        {loading ? (
                            <div className="flex justify-center items-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                            </div>
                        ) : (
                            <div className="relative">
                                <div className="prose max-w-none p-5 max-h-40 overflow-hidden">
                                    <ReadmeRenderer content={content} />
                                </div>
                                {/* Fade out effect */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/55 to-transparent pointer-events-none"></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}