import api from "./api";

export async function sendMessage(
    message,
    conversationId,
    onChunk,
    onConversationId,
) {
    const token =
        localStorage.getItem("access_token");

    const response = await fetch(
        "http://127.0.0.1:8000/chat/",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },

            body: JSON.stringify({
                message,
                conversation_id:
                    conversationId,
            }),
        },
    );

    if (!response.ok) {
        throw new Error(
            "Failed to send message"
        );
    }

    if (!response.body) {
        throw new Error(
            "Streaming is not supported"
        );
    }

    const reader =
        response.body.getReader();

    const decoder =
        new TextDecoder();

    let buffer = "";

    while (true) {
        const { value, done } =
            await reader.read();

        if (done) {
            break;
        }

        buffer += decoder.decode(
            value,
            {
                stream: true,
            }
        );

        const events =
            buffer.split("\n\n");

        buffer =
            events.pop() || "";

        for (const event of events) {
            if (
                !event.startsWith(
                    "data:"
                )
            ) {
                continue;
            }

            const data = event
                .replace(
                    /^data:\s*/,
                    ""
                )
                .trim();

            if (!data) {
                continue;
            }

            if (data === "[DONE]") {
                return;
            }

            try {
                const parsedData =
                    JSON.parse(data);

                if (
                    parsedData &&
                    typeof parsedData ===
                        "object" &&
                    parsedData.conversation_id
                ) {
                    onConversationId(
                        parsedData.conversation_id
                    );

                    continue;
                }

                if (
                    typeof parsedData ===
                    "string"
                ) {
                    onChunk(
                        parsedData
                    );
                }
            } catch (error) {
                console.error(
                    "Invalid stream chunk:",
                    data
                );
            }
        }
    }

    buffer += decoder.decode();

    if (buffer.trim()) {
        const events =
            buffer.split("\n\n");

        for (const event of events) {
            if (
                !event.startsWith(
                    "data:"
                )
            ) {
                continue;
            }

            const data = event
                .replace(
                    /^data:\s*/,
                    ""
                )
                .trim();

            if (
                !data ||
                data === "[DONE]"
            ) {
                continue;
            }

            try {
                const parsedData =
                    JSON.parse(data);

                if (
                    parsedData &&
                    typeof parsedData ===
                        "object" &&
                    parsedData.conversation_id
                ) {
                    onConversationId(
                        parsedData.conversation_id
                    );
                } else if (
                    typeof parsedData ===
                    "string"
                ) {
                    onChunk(
                        parsedData
                    );
                }
            } catch (error) {
                console.error(
                    "Invalid final stream chunk:",
                    data
                );
            }
        }
    }
}

export async function getChatHistory() {
    const response =
        await api.get(
            "/chat/history"
        );

    return response.data;
}

