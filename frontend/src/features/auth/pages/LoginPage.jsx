import LoginForm from "../components/LoginForm";
import { Bot } from "lucide-react";

function LoginPage() {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070a13] px-4 py-12">
            {/* Ambient glow, matches the assistant's blue accent */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

            <div className="relative w-full max-w-md">
                {/* Logo / brand */}
                <div className="mb-8 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-blue-500 to-blue-600 shadow-lg shadow-blue-600/30">
                        <Bot className="h-7 w-7 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-50">
                        AI DevOps Assistant
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Welcome back — log in to continue
                    </p>
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-white/10 bg-[#0f1420]/70 p-8 shadow-2xl shadow-black/40 backdrop-blur-sm">
                    <LoginForm />
                </div>
            </div>
        </div>
    );
}

export default LoginPage;