import {
    Bot,
    User,
    Copy,
    Check,
} from "lucide-react";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import ReactMarkdown from "react-markdown";

import {
    Prism as SyntaxHighlighter,
} from "react-syntax-highlighter";

import {
    oneDark,
} from "react-syntax-highlighter/dist/esm/styles/prism";


function ChatWindow({
    user,
    messages,
    loading,
}) {
    const bottomRef = useRef(null);

    const [copied, setCopied] = useState("");

    /*
     * Automatically scroll to the latest streamed content.
     */
    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);

            setCopied(text);

            setTimeout(() => {
                setCopied("");
            }, 2000);

        } catch (error) {
            console.error(
                "Failed to copy:",
                error
            );
        }
    }

    return (
        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">

                {messages.length === 0 ? (

                    /*
                     * Empty chat screen
                     */
                    <div className="mt-16 text-center">

                        <div className="mb-6 flex justify-center">
                            <div className="
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-blue-600
                                shadow-lg
                            ">
                                <Bot size={32} />
                            </div>
                        </div>

                        <h1 className="text-4xl font-bold">
                            AI DevOps Assistant
                        </h1>

                        <p className="mt-3 text-slate-400">
                            Welcome back {user?.email}
                        </p>

                        <div className="
                            mx-auto
                            mt-10
                            max-w-2xl
                            rounded-3xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-8
                            text-left
                        ">
                            <h2 className="text-xl font-semibold">
                                Ask me anything about
                            </h2>

                            <div className="
                                mt-6
                                grid
                                grid-cols-2
                                gap-4
                                md:grid-cols-3
                            ">
                                {[
                                    "Docker",
                                    "Kubernetes",
                                    "Terraform",
                                    "Ansible",
                                    "AWS",
                                    "CI/CD",
                                ].map((topic) => (
                                    <div
                                        key={topic}
                                        className="
                                            rounded-xl
                                            border
                                            border-slate-800
                                            bg-slate-950
                                            px-4
                                            py-3
                                            text-center
                                            text-sm
                                            text-slate-300
                                            transition
                                            hover:border-blue-500
                                            hover:text-white
                                        "
                                    >
                                        {topic}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                ) : (

                    /*
                     * Conversation messages
                     */
                    messages.map(
                        (message, index) => (

                            <div
                                key={index}
                                className={`
                                    flex
                                    ${
                                        message.role === "user"
                                            ? "justify-end"
                                            : "justify-start"
                                    }
                                `}
                            >

                                {message.role === "assistant" ? (

                                    /*
                                     * ASSISTANT MESSAGE
                                     */
                                    <div className="
                                        flex
                                        w-full
                                        max-w-5xl
                                        gap-4
                                    ">

                                        {/* Bot avatar */}
                                        <div className="
                                            flex
                                            h-10
                                            w-10
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-blue-600
                                        ">
                                            <Bot size={18} />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <div className="
                                                mb-2
                                                text-sm
                                                font-semibold
                                                text-slate-300
                                            ">
                                                AI Assistant
                                            </div>

                                            <div className="
                                                prose
                                                prose-invert
                                                max-w-none
                                                break-words
                                                leading-7
                                            ">

                                                {message.content ? (

                                                    /*
                                                     * Render Markdown
                                                     * once content exists.
                                                     */
                                                    <ReactMarkdown
                                                        components={{
                                                            code({
                                                                inline,
                                                                className,
                                                                children,
                                                                ...props
                                                            }) {

                                                                const match =
                                                                    /language-(\w+)/.exec(
                                                                        className ||
                                                                            ""
                                                                    );

                                                                /*
                                                                 * Code block
                                                                 */
                                                                if (
                                                                    !inline &&
                                                                    match
                                                                ) {
                                                                    const code =
                                                                        String(
                                                                            children
                                                                        ).replace(
                                                                            /\n$/,
                                                                            ""
                                                                        );

                                                                    return (
                                                                        <div className="
                                                                            my-6
                                                                            overflow-hidden
                                                                            rounded-2xl
                                                                            border
                                                                            border-slate-700
                                                                        ">

                                                                            <div className="
                                                                                flex
                                                                                items-center
                                                                                justify-between
                                                                                border-b
                                                                                border-slate-700
                                                                                bg-slate-900
                                                                                px-4
                                                                                py-3
                                                                            ">

                                                                                <span className="
                                                                                    text-xs
                                                                                    uppercase
                                                                                    tracking-wider
                                                                                    text-slate-400
                                                                                ">
                                                                                    {
                                                                                        match[1]
                                                                                    }
                                                                                </span>

                                                                                <button
                                                                                    onClick={() =>
                                                                                        copyToClipboard(
                                                                                            code
                                                                                        )
                                                                                    }
                                                                                    className="
                                                                                        rounded-lg
                                                                                        p-2
                                                                                        text-slate-400
                                                                                        transition
                                                                                        hover:bg-slate-800
                                                                                        hover:text-white
                                                                                    "
                                                                                    title="Copy code"
                                                                                >
                                                                                    {copied ===
                                                                                    code ? (
                                                                                        <Check
                                                                                            size={
                                                                                                16
                                                                                            }
                                                                                            className="text-green-400"
                                                                                        />
                                                                                    ) : (
                                                                                        <Copy
                                                                                            size={
                                                                                                16
                                                                                            }
                                                                                        />
                                                                                    )}
                                                                                </button>

                                                                            </div>

                                                                            <SyntaxHighlighter
                                                                                style={
                                                                                    oneDark
                                                                                }
                                                                                language={
                                                                                    match[1]
                                                                                }
                                                                                PreTag="div"
                                                                                customStyle={{
                                                                                    margin: 0,
                                                                                    borderRadius: 0,
                                                                                    padding: "20px",
                                                                                    background:
                                                                                        "#0f172a",
                                                                                    fontSize:
                                                                                        "0.9rem",
                                                                                    lineHeight:
                                                                                        "1.6",
                                                                                }}
                                                                                {...props}
                                                                            >
                                                                                {
                                                                                    code
                                                                                }
                                                                            </SyntaxHighlighter>

                                                                        </div>
                                                                    );
                                                                }

                                                                /*
                                                                 * Inline code
                                                                 */
                                                                return (
                                                                    <code
                                                                        className="
                                                                            rounded
                                                                            bg-slate-800
                                                                            px-1.5
                                                                            py-1
                                                                            text-sm
                                                                            text-blue-200
                                                                        "
                                                                        {...props}
                                                                    >
                                                                        {
                                                                            children
                                                                        }
                                                                    </code>
                                                                );
                                                            },

                                                            /*
                                                             * Better headings
                                                             */
                                                            h1({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <h1 className="
                                                                        mb-4
                                                                        mt-6
                                                                        text-3xl
                                                                        font-bold
                                                                        text-white
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </h1>
                                                                );
                                                            },

                                                            h2({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <h2 className="
                                                                        mb-3
                                                                        mt-6
                                                                        text-2xl
                                                                        font-bold
                                                                        text-white
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </h2>
                                                                );
                                                            },

                                                            h3({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <h3 className="
                                                                        mb-2
                                                                        mt-5
                                                                        text-xl
                                                                        font-semibold
                                                                        text-white
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </h3>
                                                                );
                                                            },

                                                            /*
                                                             * Paragraphs
                                                             */
                                                            p({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <p className="
                                                                        mb-4
                                                                        text-[15px]
                                                                        leading-7
                                                                        text-slate-200
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </p>
                                                                );
                                                            },

                                                            /*
                                                             * Lists
                                                             */
                                                            ul({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <ul className="
                                                                        mb-4
                                                                        ml-6
                                                                        list-disc
                                                                        space-y-2
                                                                        text-slate-200
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </ul>
                                                                );
                                                            },

                                                            ol({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <ol className="
                                                                        mb-4
                                                                        ml-6
                                                                        list-decimal
                                                                        space-y-2
                                                                        text-slate-200
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </ol>
                                                                );
                                                            },

                                                            /*
                                                             * Tables
                                                             */
                                                            table({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <div className="
                                                                        my-5
                                                                        overflow-x-auto
                                                                        rounded-xl
                                                                        border
                                                                        border-slate-700
                                                                    ">
                                                                        <table className="
                                                                            w-full
                                                                            border-collapse
                                                                            text-sm
                                                                        ">
                                                                            {
                                                                                children
                                                                            }
                                                                        </table>
                                                                    </div>
                                                                );
                                                            },

                                                            th({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <th className="
                                                                        border-b
                                                                        border-slate-700
                                                                        bg-slate-900
                                                                        px-4
                                                                        py-3
                                                                        text-left
                                                                        font-semibold
                                                                        text-white
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </th>
                                                                );
                                                            },

                                                            td({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <td className="
                                                                        border-b
                                                                        border-slate-800
                                                                        px-4
                                                                        py-3
                                                                        text-slate-300
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </td>
                                                                );
                                                            },

                                                            /*
                                                             * Blockquotes
                                                             */
                                                            blockquote({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <blockquote className="
                                                                        my-4
                                                                        border-l-4
                                                                        border-blue-500
                                                                        bg-slate-900/60
                                                                        px-5
                                                                        py-3
                                                                        text-slate-300
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </blockquote>
                                                                );
                                                            },
                                                        }}
                                                    >
                                                        {
                                                            message.content
                                                        }
                                                    </ReactMarkdown>

                                                ) : (

                                                    /*
                                                     * Empty assistant
                                                     * message while waiting
                                                     * for first token.
                                                     */
                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-1
                                                        py-3
                                                    ">
                                                        <span className="
                                                            h-2
                                                            w-2
                                                            rounded-full
                                                            bg-slate-400
                                                            animate-bounce
                                                        " />

                                                        <span
                                                            className="
                                                                h-2
                                                                w-2
                                                                rounded-full
                                                                bg-slate-400
                                                                animate-bounce
                                                            "
                                                            style={{
                                                                animationDelay:
                                                                    "150ms",
                                                            }}
                                                        />

                                                        <span
                                                            className="
                                                                h-2
                                                                w-2
                                                                rounded-full
                                                                bg-slate-400
                                                                animate-bounce
                                                            "
                                                            style={{
                                                                animationDelay:
                                                                    "300ms",
                                                            }}
                                                        />
                                                    </div>
                                                )}

                                            </div>
                                        </div>
                                    </div>

                                ) : (

                                    /*
                                     * USER MESSAGE
                                     */
                                    <div className="
                                        flex
                                        max-w-2xl
                                        items-end
                                        gap-3
                                    ">

                                        <div className="
                                            rounded-3xl
                                            bg-blue-600
                                            px-5
                                            py-4
                                            text-white
                                            shadow-lg
                                        ">
                                            <p className="
                                                whitespace-pre-wrap
                                                break-words
                                            ">
                                                {
                                                    message.content
                                                }
                                            </p>
                                        </div>

                                        <div className="
                                            flex
                                            h-10
                                            w-10
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-indigo-600
                                        ">
                                            <User size={18} />
                                        </div>

                                    </div>
                                )}

                            </div>
                        )
                    )
                )}

                <div ref={bottomRef} />

            </div>
        </div>
    );
}

export default ChatWindow;