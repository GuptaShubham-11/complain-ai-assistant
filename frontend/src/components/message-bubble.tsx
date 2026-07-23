import { Bot, User2 } from "lucide-react";

type Props = {
    role: "assistant" | "user";
    content: string;
    createdAt?: string;
};

export const MessageBubble = ({
    role,
    content,
    createdAt,
}: Props) => {
    const isAssistant = role === "assistant";

    return (
        <div
            className={`flex ${isAssistant ? "justify-start" : "justify-end"
                }`}
        >
            <div
                className={`max-w-[85%] rounded-xl p-4 ${isAssistant
                        ? "bg-blue-50 border border-blue-100"
                        : "bg-gray-100 border border-gray-200"
                    }`}
            >
                <div className="mb-2 flex items-center gap-2">
                    {isAssistant ? (
                        <Bot className="h-5 w-5 text-blue-600" />
                    ) : (
                        <User2 className="h-5 w-5 text-gray-600" />
                    )}

                    <span className="text-sm font-semibold">
                        {isAssistant ? "AI Assistant" : "You"}
                    </span>

                    {createdAt && (
                        <span className="ml-auto text-xs text-gray-400">
                            {new Date(createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            })}
                        </span>
                    )}
                </div>

                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
                    {content}
                </p>
            </div>
        </div>
    );
};