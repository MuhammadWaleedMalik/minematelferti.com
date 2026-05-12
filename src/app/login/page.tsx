"use client";

import Link from "next/link";
import { Mail, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      if (data.role === 'admin') {
        window.alert("Admin login successful!");
        router.push("/dashboard");
      } else {
        window.alert("Logged in successfully!");
        router.push("/");
      }
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a0b2e] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl p-10 space-y-8 relative z-10">
        
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex items-center justify-center w-12 h-12 border-2 border-white rounded-lg mx-auto hover:bg-white/10 transition-all">
            <span className="font-black text-xl tracking-tighter text-white">MF</span>
          </Link>
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-white">Welcome Back</h1>
            <p className="text-white/50 text-sm">Sign in to your MF Online portal</p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@company.com" 
                className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" 
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Password</label>
              <Link href="#" className="text-[10px] uppercase tracking-widest font-black text-white/40 hover:text-white transition-colors">Forgot?</Link>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" 
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-white text-purple-900 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-xl shadow-white/5 group mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing In..." : "Sign In"} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="flex flex-col items-center gap-6 pt-2">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30">
            <ShieldCheck size={14} className="text-green-400" />
            <span>Secure Enterprise Login</span>
          </div>
          
          <p className="text-white/40 text-xs text-center">
            Don&apos;t have an account? <Link href="/signup" className="text-white font-bold hover:underline">Request Access</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
