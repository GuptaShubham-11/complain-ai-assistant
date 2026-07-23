import { useRef, useState } from "react";
import { Paperclip, Send, X } from "lucide-react";
import axios from "axios";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import {
    addMessage,
    setLoading,
    setError,
    setFile,
    clearFile,
} from "../features/complaint/ai-slice";
import { mergeForm } from "../features/complaint/complaint-slice";

export const ChatInput = () => {
    const dispatch = useAppDispatch();

    const inputRef = useRef<HTMLInputElement>(null);

    const [message, setMessage] = useState("");

    const { file, loading } = useAppSelector(
        (state) => state.ai
    );

    const { form } = useAppSelector((state) => state.complaint);

    const handleSend = async () => {
        const text = message.trim();

        if (!text && !file) return;

        if (text) {
            dispatch(
                addMessage({
                    id: crypto.randomUUID(),
                    role: "user",
                    content: text,
                    createdAt: new Date().toISOString(),
                })
            );
        }

        dispatch(setLoading(true));
        dispatch(setError(null));

        try {
            const body = new FormData();

            if (file) {
                body.append("file", file);
            }

            body.append("message", text);
            body.append("current_data", JSON.stringify(form));

            const { data } = await axios.post(
                "http://localhost:8000/assistant/",
                body
            );

            dispatch(mergeForm(data.extracted_data));

            dispatch(
                addMessage({
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content: data.ui_message,
                    createdAt: new Date().toISOString(),
                })
            );

            setMessage("");
            dispatch(clearFile());

            if (inputRef.current) {
                inputRef.current.value = "";
            }
        } catch (err: any) {
            dispatch(
                setError(
                    err.response?.data?.detail ??
                    "Failed to communicate with AI."
                )
            );

            dispatch(
                addMessage({
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content:
                        "Sorry, I couldn't process your request.",
                    createdAt: new Date().toISOString(),
                })
            );
        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div className="border-t bg-white p-4">
            <div className="rounded-2xl border border-gray-300 p-3 shadow-sm">

                {file && (
                    <div className="mb-3 flex items-center justify-between rounded-lg bg-gray-100 px-3 py-2">
                        <div className="flex items-center gap-2">
                            <Paperclip className="h-4 w-4 text-blue-600" />
                            <span className="truncate text-sm">
                                {file.name}
                            </span>
                        </div>

                        <button
                            onClick={() => {
                                dispatch(clearFile());

                                if (inputRef.current) {
                                    inputRef.current.value = "";
                                }
                            }}
                        >
                            <X className="h-4 w-4 text-gray-500 hover:text-red-500" />
                        </button>
                    </div>
                )}

                <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (
                            e.key === "Enter" &&
                            !e.shiftKey
                        ) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder="Ask AI about this complaint..."
                    className="w-full resize-none border-none outline-none"
                />

                <div className="mt-3 flex items-center justify-between">

                    <div>
                        <input
                            ref={inputRef}
                            hidden
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const selected =
                                    e.target.files?.[0];

                                if (selected) {
                                    dispatch(setFile(selected));
                                }
                            }}
                        />

                        <button
                            onClick={() =>
                                inputRef.current?.click()
                            }
                            className="rounded-lg p-2 transition hover:bg-gray-100"
                        >
                            <Paperclip className="h-5 w-5 text-gray-600" />
                        </button>
                    </div>

                    <button
                        onClick={handleSend}
                        disabled={
                            loading ||
                            (!message.trim() && !file)
                        }
                        className="rounded-full bg-blue-600 p-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                        <Send className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};