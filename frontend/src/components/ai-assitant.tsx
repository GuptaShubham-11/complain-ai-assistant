import { Bot, InfoIcon } from "lucide-react";
import { UploadArea } from "./upload-area";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";
import { useAppSelector } from "../app/hooks";
import { useEffect, useRef } from "react";

export const AIAssistant = () => {
    const messages = useAppSelector(
        (state) => state.ai.messages
    );

    const bodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTo({
                top: bodyRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [messages]);

    return (
        <div className="sticky top-6 flex h-[550px] flex-col rounded-2xl border border-gray-300 bg-white shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b p-5">
                <div className="flex items-center gap-2">
                    <Bot className="text-blue-600" />
                    <h2 className="text-lg font-semibold">
                        AI Complaint Assistant
                    </h2>
                </div>

                <div className="group relative flex items-center">
                    <InfoIcon className="size-4 cursor-pointer text-gray-400" />

                    <div className="absolute right-0 top-6 z-10 w-56 scale-0 rounded bg-gray-200 p-2 text-xs shadow-lg transition-all group-hover:scale-100">
                        <strong>How to use:</strong> Upload a complaint
                        document or describe the issue, and I'll extract the
                        details and help complete the complaint form.
                    </div>
                </div>
            </div>

            {/* Body */}
            <div
                ref={bodyRef}
                className="flex-1 space-y-6 overflow-y-auto p-6"
            >
                <UploadArea />
                <ChatMessages />
            </div>

            {/* Footer */}
            <ChatInput />
        </div>
    );
};