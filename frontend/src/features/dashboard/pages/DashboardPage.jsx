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

    const [selectedConversation, setSelectedConversation] =
        useState(null);

    // Mobile sidebar state
    const [mobileSidebarOpen, setMobileSidebarOpen] =
        useState(false);


    const navigate = useNavigate();


    /*
     * Load user and conversations
     */
    useEffect(() => {

        async function loadProfile() {

            try {

                const data = await getProfile();

                setUser(data);

                const conversations =
                    await getConversations();

                setConversations(conversations);

            } catch (error) {

                console.error(error);

                localStorage.removeItem(
                    "access_token"
                );

                navigate("/");

            }
        }

        loadProfile();

    }, [navigate]);


    /*
     * Load selected conversation messages
     */
    useEffect(() => {

        async function loadMessages() {

            if (selectedConversation === null) {

                setMessages([]);

                return;
            }

            try {

                const conversation =
                    await getConversation(
                        selectedConversation
                    );

                setMessages(
                    conversation.messages
                );

            } catch (error) {

                console.error(
                    "Failed to load conversation:",
                    error
                );

            }

        }

        loadMessages();

    }, [selectedConversation]);


    /*
     * Select conversation
     *
     * Also close mobile sidebar.
     */
    function handleSelectConversation(id) {

        setSelectedConversation(id);

        setMobileSidebarOpen(false);

    }


    /*
     * New chat
     */
    function handleNewChat() {

        setSelectedConversation(null);

        setMessages([]);

        setMobileSidebarOpen(false);

    }


    /*
     * Logout
     */
    function handleLogout() {

        localStorage.removeItem(
            "access_token"
        );

        navigate("/");

    }


    return (

        <div className="
            flex
            h-screen
            w-full
            overflow-hidden
            bg-slate-950
            text-white
        ">

            <div className="flex min-w-0 flex-1 flex-col">

                <Header
                    onLogout={handleLogout}
                    onMenuClick={() =>
                        setMobileSidebarOpen(true)
                    }
                />


                <div className="
                    relative
                    flex
                    min-h-0
                    flex-1
                    overflow-hidden
                ">

                    <Sidebar
                        conversations={conversations}
                        selectedConversation={
                            selectedConversation
                        }
                        setSelectedConversation={
                            handleSelectConversation
                        }
                        setMessages={setMessages}
                        setConversations={
                            setConversations
                        }
                        mobileOpen={
                            mobileSidebarOpen
                        }
                        onMobileClose={() =>
                            setMobileSidebarOpen(false)
                        }
                        onNewChat={handleNewChat}
                    />


                    <main className="
                        flex
                        min-w-0
                        flex-1
                        flex-col
                        bg-slate-950
                    ">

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
                            selectedConversation={
                                selectedConversation
                            }
                            setSelectedConversation={
                                setSelectedConversation
                            }
                            setConversations={
                                setConversations
                            }
                        />

                    </main>

                </div>

            </div>

        </div>
    );
}


export default DashboardPage;