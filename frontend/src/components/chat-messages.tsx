import { useAppSelector } from "../app/hooks";
import { MessageBubble } from "./message-bubble";
import { Bot } from "lucide-react";

export const ChatMessages = () => {
    const { messages, loading } = useAppSelector(
        (state) => state.ai
    );

    if (messages.length === 0) {
        return (
            <div className="rounded-xl border border-dashed p-6 text-center text-sm text-gray-500">
                No conversation yet.
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    role={message.role}
                    content={message.content}
                    createdAt={message.createdAt}
                />
            ))}

            {loading && (
                <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-xl border border-blue-100 bg-blue-50 p-4">
                        <div className="mb-2 flex items-center gap-2">
                            <Bot className="h-5 w-5 text-blue-600" />
                            <span className="text-sm font-semibold">
                                AI Assistant
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span>Assisting</span>

                            <span className="flex gap-1">
                                <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:0ms]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:150ms]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:300ms]" />
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};