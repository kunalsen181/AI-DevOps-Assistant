import {
    Bot,
    LogOut,
    Menu,
} from "lucide-react";


function Header({
    onLogout,
    onMenuClick,
}) {

    return (

        <header className="
            sticky
            top-0
            z-50
            shrink-0
            border-b
            border-slate-800
            bg-slate-950/95
            backdrop-blur-xl
        ">

            <div className="
                flex
                h-16
                items-center
                justify-between
                px-4
                sm:h-20
                sm:px-6
                lg:mx-auto
                lg:max-w-7xl
            ">


                {/* Left side */}

                <div className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                    sm:gap-4
                ">

                    {/* Mobile hamburger */}

                    <button
                        onClick={onMenuClick}
                        className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            border
                            border-slate-800
                            bg-slate-900
                            text-slate-300
                            transition
                            hover:bg-slate-800
                            hover:text-white
                            lg:hidden
                        "
                        aria-label="Open conversations"
                    >
                        <Menu size={21} />
                    </button>


                    {/* Logo */}

                    <div className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-blue-600
                        shadow-lg
                        sm:h-12
                        sm:w-12
                        sm:rounded-2xl
                    ">
                        <Bot
                            size={21}
                            className="sm:hidden"
                        />

                        <Bot
                            size={24}
                            className="hidden sm:block"
                        />
                    </div>


                    {/* Title */}

                    <div className="min-w-0">

                        <h1 className="
                            truncate
                            text-base
                            font-bold
                            text-white
                            sm:text-xl
                        ">
                            AI DevOps Assistant
                        </h1>

                        <p className="
                            hidden
                            text-sm
                            text-slate-400
                            sm:block
                        ">
                            Learn • Build • Deploy
                        </p>

                    </div>

                </div>


                {/* Logout */}

                <button
                    onClick={onLogout}
                    className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-slate-700
                        bg-slate-900
                        text-slate-300
                        transition
                        hover:border-red-500
                        hover:bg-red-500
                        hover:text-white
                        sm:h-auto
                        sm:w-auto
                        sm:gap-2
                        sm:px-4
                        sm:py-2.5
                    "
                    aria-label="Logout"
                >

                    <LogOut size={18} />

                    <span className="hidden sm:inline">
                        Logout
                    </span>

                </button>

            </div>

        </header>
    );
}


export default Header;