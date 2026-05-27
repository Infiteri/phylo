import { useState, useRef } from "react";
import ReadmeRenderer from "./ReadmeRenderer";

export default function ReadmeEditor({ initialContent = "", onSave }) {
    const [content, setContent] = useState(initialContent);
    const [isEditing, setIsEditing] = useState(false);
    
    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            setIsEditing(false);
        } else if (e.key === "Enter" && e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            handleSave();
        } else if (e.key === "Enter" && e.ctrlKey) {
            e.preventDefault();
            const textarea = e.target;
            const { selectionStart, value } = textarea;

            const lineEnd = value.indexOf("\n", selectionStart);
            const endOfLine = lineEnd === -1 ? value.length : lineEnd;

            const newValue = value.slice(0, endOfLine) + "\n" + value.slice(endOfLine);
            setContent(newValue);

            requestAnimationFrame(() => {
                textarea.selectionStart = endOfLine + 1;
                textarea.selectionEnd = endOfLine + 1;
            });
        }
    };

    const handleSave = () => {
        setIsEditing(false);
        onSave?.(content);
    };

    const handleBlur = (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsEditing(false);
        }
    };

    return (
        <div className="p-8">
            {isEditing ? (
                <div className="flex flex-col gap-4" onBlur={handleBlur}>
                    <textarea
                        autoFocus
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="w-full p-6 font-mono text-base border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 resize-none bg-white/90"
                        rows={20}
                        placeholder="Write your markdown here..."
                    />
                    <div className="flex justify-end">
                        <button
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={handleSave}
                            className="px-6 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            Save
                        </button>
                    </div>
                </div>
            ) : (
                <div
                    onClick={() => setIsEditing(true)}
                    className="p-6 border border-gray-200 rounded-lg bg-white/50 min-h-[400px] cursor-text"
                >
                    {content
                        ? <ReadmeRenderer content={content} />
                        : <p className="text-gray-400 text-sm">Click to start writing...</p>
                    }
                </div>
            )}
        </div>
    );
}