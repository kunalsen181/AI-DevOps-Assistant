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
import remarkGfm from "remark-gfm";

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
        <div className="
            flex-1
            overflow-y-auto
            px-3
            py-5
            sm:px-5
            sm:py-6
            md:px-8
            md:py-8
        ">
            <div className="
                mx-auto
                flex
                w-full
                max-w-5xl
                flex-col
                gap-6
                sm:gap-8
            ">

                {messages.length === 0 ? (

                    /*
                     * EMPTY CHAT SCREEN
                     */
                    <div className="
                        mx-auto
                        mt-8
                        w-full
                        max-w-3xl
                        text-center
                        sm:mt-16
                    ">

                        {/* Bot Icon */}
                        <div className="
                            mb-5
                            flex
                            justify-center
                            sm:mb-6
                        ">
                            <div className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                bg-blue-600
                                shadow-lg
                                shadow-blue-900/30
                                sm:h-16
                                sm:w-16
                            ">
                                <Bot
                                    size={28}
                                    className="sm:hidden"
                                />

                                <Bot
                                    size={32}
                                    className="hidden sm:block"
                                />
                            </div>
                        </div>

                        <h1 className="
                            text-2xl
                            font-bold
                            text-white
                            sm:text-3xl
                            md:text-4xl
                        ">
                            AI DevOps Assistant
                        </h1>

                        <p className="
                            mt-3
                            px-3
                            text-sm
                            text-slate-400
                            sm:text-base
                        ">
                            Welcome back{" "}
                            <span className="text-slate-300">
                                {user?.email}
                            </span>
                        </p>

                        <div className="
                            mx-auto
                            mt-8
                            max-w-2xl
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900/60
                            p-5
                            text-left
                            sm:mt-10
                            sm:rounded-3xl
                            sm:p-8
                        ">

                            <h2 className="
                                text-lg
                                font-semibold
                                text-white
                                sm:text-xl
                            ">
                                Ask me anything about
                            </h2>

                            <div className="
                                mt-5
                                grid
                                grid-cols-2
                                gap-3
                                sm:mt-6
                                sm:gap-4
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
                                            px-3
                                            py-3
                                            text-center
                                            text-sm
                                            text-slate-300
                                            transition
                                            hover:border-blue-500
                                            hover:text-white
                                            sm:px-4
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
                     * CHAT MESSAGES
                     */
                    messages.map(
                        (message, index) => (

                            <div
                                key={index}
                                className={`
                                    flex
                                    w-full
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
                                        gap-3
                                        sm:gap-4
                                    ">

                                        {/* Bot Avatar */}
                                        <div className="
                                            flex
                                            h-9
                                            w-9
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-blue-600
                                            shadow-md
                                            sm:h-10
                                            sm:w-10
                                        ">
                                            <Bot
                                                size={17}
                                                className="sm:hidden"
                                            />

                                            <Bot
                                                size={18}
                                                className="hidden sm:block"
                                            />
                                        </div>

                                        <div className="
                                            min-w-0
                                            flex-1
                                            overflow-hidden
                                        ">

                                            <div className="
                                                mb-2
                                                text-xs
                                                font-semibold
                                                text-slate-400
                                                sm:text-sm
                                                sm:text-slate-300
                                            ">
                                                AI Assistant
                                            </div>

                                            <div className="
                                                prose
                                                prose-invert
                                                max-w-none
                                                break-words
                                                text-sm
                                                leading-7
                                                sm:text-[15px]
                                            ">

                                                {message.content ? (

                                                    <ReactMarkdown
                                                        remarkPlugins={[remarkGfm]}
                                                        components={{

                                                            /*
                                                             * CODE BLOCKS
                                                             */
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

                                                                const code =
                                                                    String(
                                                                        children
                                                                    ).replace(
                                                                        /\n$/,
                                                                        ""
                                                                    );

                                                                if (
                                                                    !inline &&
                                                                    match
                                                                ) {

                                                                    return (
                                                                        <div className="
                                                                            my-4
                                                                            w-full
                                                                            max-w-full
                                                                            overflow-hidden
                                                                            rounded-xl
                                                                            border
                                                                            border-slate-700
                                                                            sm:my-6
                                                                            sm:rounded-2xl
                                                                        ">

                                                                            {/* Code Header */}
                                                                            <div className="
                                                                                flex
                                                                                items-center
                                                                                justify-between
                                                                                border-b
                                                                                border-slate-700
                                                                                bg-slate-900
                                                                                px-3
                                                                                py-2.5
                                                                                sm:px-4
                                                                                sm:py-3
                                                                            ">

                                                                                <span className="
                                                                                    text-[10px]
                                                                                    font-medium
                                                                                    uppercase
                                                                                    tracking-wider
                                                                                    text-slate-400
                                                                                    sm:text-xs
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
                                                                                        flex
                                                                                        h-8
                                                                                        w-8
                                                                                        items-center
                                                                                        justify-center
                                                                                        rounded-lg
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
                                                                                            className="
                                                                                                text-green-400
                                                                                            "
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

                                                                            {/* Horizontal scrolling for code */}
                                                                            <div className="
                                                                                max-w-full
                                                                                overflow-x-auto
                                                                            ">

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
                                                                                        padding: "16px",
                                                                                        background:
                                                                                            "#0f172a",
                                                                                        fontSize:
                                                                                            "0.85rem",
                                                                                        lineHeight:
                                                                                            "1.6",
                                                                                        minWidth:
                                                                                            "max-content",
                                                                                    }}
                                                                                    {...props}
                                                                                >
                                                                                    {
                                                                                        code
                                                                                    }
                                                                                </SyntaxHighlighter>

                                                                            </div>

                                                                        </div>
                                                                    );
                                                                }

                                                                /*
                                                                 * INLINE CODE
                                                                 */
                                                                return (
                                                                    <code
                                                                        className="
                                                                            break-words
                                                                            rounded
                                                                            bg-slate-800
                                                                            px-1.5
                                                                            py-1
                                                                            text-xs
                                                                            text-blue-200
                                                                            sm:text-sm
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
                                                             * HEADINGS
                                                             */
                                                            h1({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <h1 className="
                                                                        mb-3
                                                                        mt-6
                                                                        text-2xl
                                                                        font-bold
                                                                        text-white
                                                                        sm:mb-4
                                                                        sm:text-3xl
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
                                                                        text-xl
                                                                        font-bold
                                                                        text-white
                                                                        sm:text-2xl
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
                                                                        text-lg
                                                                        font-semibold
                                                                        text-white
                                                                        sm:text-xl
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </h3>
                                                                );
                                                            },


                                                            /*
                                                             * PARAGRAPH
                                                             */
                                                            p({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <p className="
                                                                        mb-4
                                                                        break-words
                                                                        text-sm
                                                                        leading-7
                                                                        text-slate-200
                                                                        sm:text-[15px]
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </p>
                                                                );
                                                            },


                                                            /*
                                                             * UNORDERED LIST
                                                             */
                                                            ul({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <ul className="
                                                                        mb-4
                                                                        ml-5
                                                                        list-disc
                                                                        space-y-2
                                                                        text-sm
                                                                        text-slate-200
                                                                        sm:ml-6
                                                                        sm:text-[15px]
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </ul>
                                                                );
                                                            },


                                                            /*
                                                             * ORDERED LIST
                                                             */
                                                            ol({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <ol className="
                                                                        mb-4
                                                                        ml-5
                                                                        list-decimal
                                                                        space-y-2
                                                                        text-sm
                                                                        text-slate-200
                                                                        sm:ml-6
                                                                        sm:text-[15px]
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </ol>
                                                                );
                                                            },


                                                            /*
                                                             * TABLE
                                                             */
                                                            table({
                                                                children,
                                                            }) {
                                                                return (
                                                                    <div className="
                                                                        my-5
                                                                        w-full
                                                                        max-w-full
                                                                        overflow-x-auto
                                                                        rounded-xl
                                                                        border
                                                                        border-slate-700
                                                                    ">

                                                                        <table className="
                                                                            min-w-full
                                                                            border-collapse
                                                                            text-xs
                                                                            sm:text-sm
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
                                                                        whitespace-nowrap
                                                                        border-b
                                                                        border-slate-700
                                                                        bg-slate-900
                                                                        px-3
                                                                        py-3
                                                                        text-left
                                                                        font-semibold
                                                                        text-white
                                                                        sm:px-4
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
                                                                        px-3
                                                                        py-3
                                                                        align-top
                                                                        text-slate-300
                                                                        sm:px-4
                                                                    ">
                                                                        {
                                                                            children
                                                                        }
                                                                    </td>
                                                                );
                                                            },


                                                            /*
                                                             * BLOCKQUOTE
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
                                                                        px-4
                                                                        py-3
                                                                        text-sm
                                                                        text-slate-300
                                                                        sm:px-5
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
                                                     * TYPING INDICATOR
                                                     */
                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-1.5
                                                        py-3
                                                    ">

                                                        <span className="
                                                            h-2
                                                            w-2
                                                            rounded-full
                                                            bg-blue-400
                                                            animate-bounce
                                                        " />

                                                        <span
                                                            className="
                                                                h-2
                                                                w-2
                                                                rounded-full
                                                                bg-blue-400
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
                                                                bg-blue-400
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
                                        max-w-[90%]
                                        items-end
                                        gap-2
                                        sm:max-w-2xl
                                        sm:gap-3
                                    ">

                                        <div className="
                                            break-words
                                            rounded-2xl
                                            rounded-br-md
                                            bg-blue-600
                                            px-4
                                            py-3
                                            text-sm
                                            text-white
                                            shadow-lg
                                            shadow-blue-900/20
                                            sm:rounded-3xl
                                            sm:rounded-br-md
                                            sm:px-5
                                            sm:py-4
                                            sm:text-base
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


                                        {/* User Avatar */}
                                        <div className="
                                            flex
                                            h-9
                                            w-9
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-indigo-600
                                            sm:h-10
                                            sm:w-10
                                        ">
                                            <User
                                                size={17}
                                                className="sm:hidden"
                                            />

                                            <User
                                                size={18}
                                                className="hidden sm:block"
                                            />
                                        </div>

                                    </div>
                                )}

                            </div>
                        )
                    )
                )}

                {/* Streaming/loading safety indicator */}
                {loading &&
                    messages.length > 0 &&
                    messages[
                        messages.length - 1
                    ]?.role !== "assistant" && (

                        <div className="
                            flex
                            items-center
                            gap-3
                            text-sm
                            text-slate-400
                        ">

                            <div className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-full
                                bg-blue-600
                            ">
                                <Bot size={17} />
                            </div>

                            <div className="
                                flex
                                gap-1
                            ">
                                <span className="
                                    h-2
                                    w-2
                                    rounded-full
                                    bg-blue-400
                                    animate-bounce
                                " />

                                <span
                                    className="
                                        h-2
                                        w-2
                                        rounded-full
                                        bg-blue-400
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
                                        bg-blue-400
                                        animate-bounce
                                    "
                                    style={{
                                        animationDelay:
                                            "300ms",
                                    }}
                                />
                            </div>

                        </div>
                    )}

                <div ref={bottomRef} />

            </div>
        </div>
    );
}

export default ChatWindow;