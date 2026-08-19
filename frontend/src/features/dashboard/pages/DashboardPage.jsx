import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";

import { getProfile } from "../../../services/userService";
import {
    getConversations,
    getConversation,
} from "../../../services/conversationService";

function DashboardPage() {
    const [user, setUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        async function loadProfile() {
            try {
                const data = await getProfile();
                setUser(data);
                const conversations = await getConversations();
                setConversations(conversations);
            } catch (error) {
                localStorage.removeItem("access_token");
                navigate("/");
            }
        }

        loadProfile();
    }, []);

    useEffect(() => {
        async function loadMessages() {
            if (selectedConversation === null) {
                setMessages([]);
                return;
            }

            try {
                const conversation = await getConversation(
                    selectedConversation
                );

                setMessages(conversation.messages);
            } catch (error) {
                console.error(error);
            }
        }

        loadMessages();
    }, [selectedConversation]);

    function handleLogout() {
        localStorage.removeItem("access_token");
        navigate("/");
    }

    return (
        <div className="flex h-screen flex-col bg-slate-950 text-white">

            <Header onLogout={handleLogout} />

            <div className="flex flex-1 overflow-hidden">

                <Sidebar
                    conversations={conversations}
                    selectedConversation={selectedConversation}
                    setSelectedConversation={setSelectedConversation}
                    setMessages={setMessages}
                    setConversations={setConversations}
                />

                <main className="flex min-w-0 flex-1 flex-col bg-slate-950">

                    <ChatWindow
                        user={user}
                        messages={messages}
                        loading={loading}
                    />

                    <ChatInput
                        messages={messages}
                        setMessages={setMessages}
                        loading={loading}
                        setLoading={setLoading}
                        selectedConversation={selectedConversation}
                        setSelectedConversation={setSelectedConversation}
                        setConversations={setConversations}
                    />

                </main>

            </div>

        </div>
    );
}

export default DashboardPage;