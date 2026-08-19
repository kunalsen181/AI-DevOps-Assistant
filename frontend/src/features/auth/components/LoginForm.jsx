import { useState } from "react";
import { login, register } from "../../../services/authService";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";

function LoginForm() {
    const [mode, setMode] = useState("login"); // "login" | "register"

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [info, setInfo] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const isLogin = mode === "login";

    function switchMode(nextMode) {
        setMode(nextMode);
        setError("");
        setInfo("");
        setPassword("");
        setConfirmPassword("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setInfo("");

        if (!isLogin && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                const data = await login({ email, password });
                localStorage.setItem("access_token", data.access_token);
                navigate("/dashboard");
            } else {
                await register({ email, password });
                setInfo("Account created. You can log in now.");
                switchMode("login");
            }
        } catch (err) {
            setError(err?.message || "Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            {/* Mode switch */}
            <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#0b0f1a] p-1">
                <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className={`rounded-lg py-2 text-sm font-medium transition ${
                        isLogin
                            ? "bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow shadow-blue-600/25"
                            : "text-slate-400 hover:text-slate-200"
                    }`}
                >
                    Log in
                </button>
                <button
                    type="button"
                    onClick={() => switchMode("register")}
                    className={`rounded-lg py-2 text-sm font-medium transition ${
                        !isLogin
                            ? "bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow shadow-blue-600/25"
                            : "text-slate-400 hover:text-slate-200"
                    }`}
                >
                    Register
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-slate-300"
                    >
                        Email
                    </label>
                    <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-white/10 bg-[#0b0f1a] py-2.5 pl-10 pr-3 text-sm text-slate-100 placeholder-slate-600 outline-none transition focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="mb-1.5 block text-sm font-medium text-slate-300"
                    >
                        Password
                    </label>
                    <div className="relative">
                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            required
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-white/10 bg-[#0b0f1a] py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder-slate-600 outline-none transition focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                            tabIndex={-1}
                        >
                            {showPassword ? (
                                <EyeOff className="h-4.5 w-4.5" />
                            ) : (
                                <Eye className="h-4.5 w-4.5" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Confirm password (register only) */}
                {!isLogin && (
                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="mb-1.5 block text-sm font-medium text-slate-300"
                        >
                            Confirm password
                        </label>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-500" />
                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                required
                                value={confirmPassword}
                                onChange={(event) =>
                                    setConfirmPassword(event.target.value)
                                }
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-white/10 bg-[#0b0f1a] py-2.5 pl-10 pr-3 text-sm text-slate-100 placeholder-slate-600 outline-none transition focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>
                    </div>
                )}

                {/* Info message (e.g. registration success) */}
                {info && (
                    <p className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        {info}
                    </p>
                )}

                {/* Error message */}
                {error && (
                    <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-blue-500 to-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {loading
                        ? isLogin
                            ? "Signing in..."
                            : "Creating account..."
                        : isLogin
                        ? "Log in"
                        : "Create account"}
                </button>
            </form>
        </div>
    );
}

export default LoginForm;