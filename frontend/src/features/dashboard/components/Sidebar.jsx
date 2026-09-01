import { useState } from "react";

import {
    MessageSquarePlus,
    Sparkles,
    Trash2,
    Pencil,
    Check,
    X,
    PanelLeftClose,
} from "lucide-react";

import {
    deleteConversation,
    renameConversation,
} from "../../../services/conversationService";


function Sidebar({
    conversations,
    selectedConversation,
    setSelectedConversation,
    setMessages,
    setConversations,
    mobileOpen,
    onMobileClose,
    onNewChat,
}) {

    const [
        conversationToDelete,
        setConversationToDelete,
    ] = useState(null);

    const [
        editingConversation,
        setEditingConversation,
    ] = useState(null);

    const [
        editedTitle,
        setEditedTitle,
    ] = useState("");


    async function handleDelete(conversationId) {

        try {

            await deleteConversation(
                conversationId
            );

            setConversations((previous) =>
                previous.filter(
                    (conversation) =>
                        conversation.id !==
                        conversationId
                )
            );


            if (
                selectedConversation ===
                conversationId
            ) {

                setSelectedConversation(null);

                setMessages([]);

            }

        } catch (error) {

            console.error(error);

        }
    }


    async function handleRename() {

        if (!editedTitle.trim()) {
            return;
        }

        try {

            const updatedConversation =
                await renameConversation(
                    editingConversation,
                    editedTitle.trim()
                );


            setConversations((previous) =>
                previous.map(
                    (conversation) =>
                        conversation.id ===
                        updatedConversation.id
                            ? updatedConversation
                            : conversation
                )
            );


            setEditingConversation(null);

            setEditedTitle("");

        } catch (error) {

            console.error(error);

        }
    }


    function handleConversationClick(id) {

        setSelectedConversation(id);

        onMobileClose();

    }


    function handleNewChatClick() {

        if (onNewChat) {

            onNewChat();

        } else {

            setSelectedConversation(null);

            setMessages([]);

            onMobileClose();

        }

    }


    const sidebarContent = (

        <>

            {/* Header */}

            <div className="
                flex
                items-center
                justify-between
                border-b
                border-slate-800
                px-5
                py-4
            ">

                <div>

                    <p className="
                        text-sm
                        font-semibold
                        text-white
                    ">
                        Conversations
                    </p>

                    <p className="
                        mt-0.5
                        text-xs
                        text-slate-500
                    ">
                        Your chat history
                    </p>

                </div>


                {/* Mobile close */}

                <button
                    onClick={onMobileClose}
                    className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-xl
                        text-slate-400
                        transition
                        hover:bg-slate-800
                        hover:text-white
                        lg:hidden
                    "
                    aria-label="Close conversations"
                >
                    <PanelLeftClose size={20} />
                </button>

            </div>


            {/* New Chat */}

            <div className="p-5">

                <button
                    onClick={handleNewChatClick}
                    className="
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-3
                        rounded-2xl
                        bg-blue-600
                        py-4
                        font-medium
                        text-white
                        shadow-lg
                        shadow-blue-600/10
                        transition
                        hover:bg-blue-700
                        hover:shadow-blue-600/20
                    "
                >

                    <MessageSquarePlus size={20} />

                    New Chat

                </button>

            </div>


            {/* Conversations */}

            <div className="
                min-h-0
                flex-1
                overflow-y-auto
                px-5
            ">

                <h2 className="
                    mb-4
                    text-xs
                    font-semibold
                    uppercase
                    tracking-widest
                    text-slate-500
                ">
                    Recent Chats
                </h2>


                {conversations.length === 0 ? (

                    <div className="
                        rounded-2xl
                        border
                        border-dashed
                        border-slate-800
                        bg-slate-900
                        p-6
                        text-center
                    ">

                        <div className="
                            mx-auto
                            mb-4
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-slate-800
                        ">

                            <Sparkles
                                size={22}
                                className="text-blue-400"
                            />

                        </div>


                        <p className="
                            font-medium
                            text-slate-300
                        ">
                            No conversations yet
                        </p>


                        <p className="
                            mt-2
                            text-sm
                            leading-6
                            text-slate-500
                        ">
                            Start a new chat and your
                            conversations will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-2">

                        {conversations.map(
                            (conversation) => (

                                <div
                                    key={
                                        conversation.id
                                    }
                                    onClick={() =>
                                        handleConversationClick(
                                            conversation.id
                                        )
                                    }
                                    className={`
                                        group
                                        cursor-pointer
                                        rounded-2xl
                                        border
                                        px-4
                                        py-3
                                        transition-all
                                        duration-200
                                        ${
                                            selectedConversation ===
                                            conversation.id
                                                ? "border-blue-500/70 bg-slate-800 shadow-md"
                                                : "border-transparent hover:border-slate-700 hover:bg-slate-900"
                                        }
                                    `}
                                >

                                    <div className="
                                        flex
                                        items-center
                                        justify-between
                                    ">

                                        <div className="
                                            min-w-0
                                            flex-1
                                        ">

                                            {editingConversation ===
                                            conversation.id ? (

                                                <input
                                                    autoFocus
                                                    value={
                                                        editedTitle
                                                    }
                                                    onChange={(
                                                        event
                                                    ) =>
                                                        setEditedTitle(
                                                            event.target.value
                                                        )
                                                    }
                                                    onClick={(event) =>
                                                        event.stopPropagation()
                                                    }
                                                    onKeyDown={(
                                                        event
                                                    ) => {

                                                        if (
                                                            event.key ===
                                                            "Enter"
                                                        ) {
                                                            handleRename();
                                                        }

                                                        if (
                                                            event.key ===
                                                            "Escape"
                                                        ) {

                                                            setEditingConversation(
                                                                null
                                                            );

                                                            setEditedTitle(
                                                                ""
                                                            );

                                                        }

                                                    }}
                                                    className="
                                                        w-full
                                                        rounded-lg
                                                        border
                                                        border-blue-500
                                                        bg-slate-800
                                                        px-3
                                                        py-2
                                                        text-sm
                                                        text-white
                                                        outline-none
                                                        focus:ring-2
                                                        focus:ring-blue-500/30
                                                    "
                                                />

                                            ) : (

                                                <p className="
                                                    truncate
                                                    text-sm
                                                    font-semibold
                                                    text-white
                                                ">
                                                    {
                                                        conversation.title
                                                    }
                                                </p>

                                            )}


                                            <p className="
                                                mt-1
                                                truncate
                                                text-xs
                                                text-slate-500
                                            ">

                                                {new Date(
                                                    conversation.created_at + "Z"
                                                ).toLocaleString(
                                                    "en-IN",
                                                    {
                                                        timeZone: "Asia/Kolkata",
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                        hour12: true,
                                                    }
                                                )}

                                            </p>

                                        </div>


                                        {/* Actions */}

                                        <div
                                            className={`
                                                ml-2
                                                flex
                                                shrink-0
                                                items-center
                                                gap-1
                                                transition-opacity
                                                ${
                                                    editingConversation ===
                                                    conversation.id
                                                        ? "opacity-100"
                                                        : "opacity-0 group-hover:opacity-100"
                                                }
                                            `}
                                        >

                                            {editingConversation ===
                                            conversation.id ? (

                                                <>

                                                    <button
                                                        onClick={async (
                                                            event
                                                        ) => {

                                                            event.stopPropagation();

                                                            await handleRename();

                                                        }}
                                                        className="
                                                            flex
                                                            h-8
                                                            w-8
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                            text-green-400
                                                            hover:bg-green-500/10
                                                        "
                                                    >
                                                        <Check size={16} />
                                                    </button>


                                                    <button
                                                        onClick={(
                                                            event
                                                        ) => {

                                                            event.stopPropagation();

                                                            setEditingConversation(
                                                                null
                                                            );

                                                            setEditedTitle(
                                                                ""
                                                            );

                                                        }}
                                                        className="
                                                            flex
                                                            h-8
                                                            w-8
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                            text-slate-400
                                                            hover:bg-slate-700
                                                        "
                                                    >
                                                        <X size={16} />
                                                    </button>

                                                </>

                                            ) : (

                                                <>

                                                    <button
                                                        onClick={(
                                                            event
                                                        ) => {

                                                            event.stopPropagation();

                                                            setEditingConversation(
                                                                conversation.id
                                                            );

                                                            setEditedTitle(
                                                                conversation.title
                                                            );

                                                        }}
                                                        className="
                                                            flex
                                                            h-8
                                                            w-8
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                            text-slate-500
                                                            hover:bg-slate-700
                                                            hover:text-blue-400
                                                        "
                                                    >
                                                        <Pencil size={16} />
                                                    </button>


                                                    <button
                                                        onClick={(
                                                            event
                                                        ) => {

                                                            event.stopPropagation();

                                                            setConversationToDelete(
                                                                conversation
                                                            );

                                                        }}
                                                        className="
                                                            flex
                                                            h-8
                                                            w-8
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                            text-slate-500
                                                            hover:bg-slate-700
                                                            hover:text-red-400
                                                        "
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>

                                                </>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>


            {/* Footer */}

            <div className="
                border-t
                border-slate-800
                p-5
            ">

                <div className="
                    rounded-2xl
                    bg-slate-900
                    p-4
                ">

                    <p className="
                        text-sm
                        font-medium
                        text-white
                    ">
                        AI DevOps Assistant
                    </p>

                    <p className="
                        mt-1
                        text-xs
                        text-slate-500
                    ">
                        Powered by Gemini
                    </p>

                </div>

            </div>

        </>

    );


    return (

        <>

            {/* Desktop Sidebar */}

            <aside className="
                hidden
                w-80
                shrink-0
                flex-col
                border-r
                border-slate-800
                bg-slate-950
                lg:flex
            ">

                {sidebarContent}

            </aside>


            {/* Mobile overlay */}

            {mobileOpen && (

                <div
                    className="
                        fixed
                        inset-0
                        z-[60]
                        bg-black/60
                        backdrop-blur-sm
                        lg:hidden
                    "
                    onClick={onMobileClose}
                />

            )}


            {/* Mobile sidebar */}

            <aside
                className={`
                    fixed
                    inset-y-0
                    left-0
                    z-[70]
                    flex
                    w-[85%]
                    max-w-sm
                    flex-col
                    border-r
                    border-slate-800
                    bg-slate-950
                    shadow-2xl
                    transition-transform
                    duration-300
                    ease-out
                    lg:hidden
                    ${
                        mobileOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >

                {sidebarContent}

            </aside>


            {/* Delete modal */}

            {conversationToDelete && (

                <div className="
                    fixed
                    inset-0
                    z-[100]
                    flex
                    items-center
                    justify-center
                    bg-black/60
                    p-4
                    backdrop-blur-sm
                ">

                    <div className="
                        w-full
                        max-w-md
                        rounded-3xl
                        border
                        border-slate-700
                        bg-slate-900
                        p-6
                        shadow-2xl
                    ">

                        <h2 className="
                            text-xl
                            font-semibold
                            text-white
                        ">
                            Delete Conversation?
                        </h2>


                        <p className="
                            mt-4
                            text-sm
                            leading-6
                            text-slate-400
                        ">
                            Are you sure you want to
                            permanently delete
                        </p>


                        <p className="
                            mt-2
                            truncate
                            rounded-lg
                            bg-slate-800
                            px-3
                            py-2
                            font-medium
                            text-white
                        ">
                            {
                                conversationToDelete.title
                            }
                        </p>


                        <p className="
                            mt-4
                            text-sm
                            text-red-400
                        ">
                            This action cannot be undone.
                        </p>


                        <div className="
                            mt-8
                            flex
                            flex-col-reverse
                            gap-3
                            sm:flex-row
                            sm:justify-end
                        ">

                            <button
                                onClick={() =>
                                    setConversationToDelete(
                                        null
                                    )
                                }
                                className="
                                    rounded-xl
                                    border
                                    border-slate-700
                                    px-5
                                    py-2.5
                                    text-slate-300
                                    hover:bg-slate-800
                                "
                            >
                                Cancel
                            </button>


                            <button
                                onClick={async () => {

                                    await handleDelete(
                                        conversationToDelete.id
                                    );

                                    setConversationToDelete(
                                        null
                                    );

                                }}
                                className="
                                    rounded-xl
                                    bg-red-600
                                    px-5
                                    py-2.5
                                    text-white
                                    hover:bg-red-700
                                "
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>

    );
}


export default Sidebar;