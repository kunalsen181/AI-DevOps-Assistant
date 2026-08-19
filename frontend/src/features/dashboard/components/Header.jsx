import { Bot, LogOut } from "lucide-react";

function Header({ onLogout }) {
    return (
        <header
            className="
                sticky
                top-0
                z-50
                border-b
                border-slate-800
                bg-slate-950/90
                backdrop-blur
            "
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-lg">
                        <Bot size={24} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-white">
                            AI DevOps Assistant
                        </h1>

                        <p className="text-sm text-slate-400">
                            Learn • Build • Deploy
                        </p>
                    </div>

                </div>

                <button
                    onClick={onLogout}
                    className="
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-700
                        bg-slate-900
                        px-4
                        py-2.5
                        text-slate-300
                        transition
                        hover:border-red-500
                        hover:bg-red-500
                        hover:text-white
                    "
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>
        </header>
    );
}

export default Header;