import { useRef, useState } from "react";
import { LoaderCircle, SendHorizontal } from "lucide-react";

import { sendMessage } from "../../../services/chatService";
import { getConversations } from "../../../services/conversationService";

function ChatInput({
    messages,
    setMessages,
    loading,
    setLoading,
    selectedConversation,
    setSelectedConversation,
    setConversations,
}) {
    const [message, setMessage] = useState("");

    const streamedContentRef = useRef("");
    const updateTimerRef = useRef(null);

    function updateAssistantMessage(content) {
        setMessages((previousMessages) => {
            const updatedMessages = [...previousMessages];

            const lastMessage =
                updatedMessages[
                    updatedMessages.length - 1
                ];

            if (
                lastMessage &&
                lastMessage.role === "assistant"
            ) {
                updatedMessages[
                    updatedMessages.length - 1
                ] = {
                    ...lastMessage,
                    content,
                };
            }

            return updatedMessages;
        });
    }

    function scheduleUpdate() {
        if (updateTimerRef.current) {
            return;
        }

        updateTimerRef.current = setTimeout(() => {
            updateTimerRef.current = null;

            updateAssistantMessage(
                streamedContentRef.current
            );
        }, 40);
    }

    function flushUpdate() {
        if (updateTimerRef.current) {
            clearTimeout(updateTimerRef.current);
            updateTimerRef.current = null;
        }

        updateAssistantMessage(
            streamedContentRef.current
        );
    }

    async function handleSend() {
        if (!message.trim() || loading) {
            return;
        }

        const currentMessage = message.trim();
        const currentConversationId =
            selectedConversation;

        setMessage("");

        streamedContentRef.current = "";

        if (updateTimerRef.current) {
            clearTimeout(updateTimerRef.current);
            updateTimerRef.current = null;
        }

        setMessages((previousMessages) => [
            ...previousMessages,
            {
                role: "user",
                content: currentMessage,
            },
            {
                role: "assistant",
                content: "",
            },
        ]);

        let newConversationId = null;

        try {
            setLoading(true);

            await sendMessage(
                currentMessage,
                currentConversationId,
                (chunk) => {
                    streamedContentRef.current += chunk;

                    scheduleUpdate();
                },
                (conversationId) => {
                    newConversationId =
                        conversationId;
                },
            );

            flushUpdate();

            if (
                currentConversationId === null &&
                newConversationId !== null
            ) {
                setSelectedConversation(
                    newConversationId
                );

                try {
                    const conversations =
                        await getConversations();

                    setConversations(
                        conversations
                    );
                } catch (error) {
                    console.error(
                        "Failed to refresh conversations:",
                        error
                    );
                }
            }
        } catch (error) {
            console.error(
                "Streaming error:",
                error
            );

            streamedContentRef.current =
                "Something went wrong. Please try again.";

            flushUpdate();
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-5">
            <div className="mx-auto flex w-full max-w-5xl items-end gap-3">

                <div className="flex-1">
                    <input
                        type="text"
                        value={message}
                        disabled={loading}
                        onChange={(event) =>
                            setMessage(
                                event.target.value
                            )
                        }
                        onKeyDown={(event) => {
                            if (
                                event.key === "Enter" &&
                                !event.shiftKey
                            ) {
                                event.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Ask about Docker, Kubernetes, Terraform..."
                        className="
                            w-full
                            rounded-2xl
                            border
                            border-slate-700
                            bg-slate-900
                            px-5
                            py-4
                            text-white
                            placeholder:text-slate-500
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-500/20
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    />
                </div>

                <button
                    onClick={handleSend}
                    disabled={
                        loading ||
                        !message.trim()
                    }
                    className="
                        flex
                        h-14
                        w-14
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                        bg-blue-600
                        text-white
                        transition
                        hover:bg-blue-700
                        disabled:cursor-not-allowed
                        disabled:bg-slate-700
                    "
                >
                    {loading ? (
                        <LoaderCircle
                            size={22}
                            className="animate-spin"
                        />
                    ) : (
                        <SendHorizontal
                            size={22}
                        />
                    )}
                </button>

            </div>
        </div>
    );
}

export default ChatInput;

