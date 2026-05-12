"use client";

import Link from "next/link";
import { User, Mail, Lock, FileText, ArrowRight, Activity } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    fullname: "",
    email: "",
    password: "",
    age: "",
    description: "",
    experience: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      window.alert("Account created successfully! You can now log in.");
      router.push("/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a0b2e] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl p-10 space-y-8 relative z-10 my-10">
        
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex items-center justify-center w-12 h-12 border-2 border-white rounded-lg mx-auto hover:bg-white/10 transition-all">
            <span className="font-black text-xl tracking-tighter text-white">MF</span>
          </Link>
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-white">Create Account</h1>
            <p className="text-white/50 text-sm">Join the MF Online portal</p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSignup}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Username</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="johndoe" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" name="fullname" value={formData.fullname} onChange={handleChange} placeholder="John Doe" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" required />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="user@company.com" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Age</label>
              <div className="relative">
                <Activity size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="25" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Description</label>
              <div className="relative">
                <FileText size={16} className="absolute left-4 top-4 text-white/30" />
                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Tell us about yourself..." rows={3} className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all resize-none"></textarea>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Experience</label>
              <div className="relative">
                <FileText size={16} className="absolute left-4 top-4 text-white/30" />
                <textarea name="experience" value={formData.experience} onChange={handleChange} placeholder="Your experience..." rows={3} className="w-full bg-white/10 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all resize-none"></textarea>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-white text-purple-900 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-xl shadow-white/5 group mt-4 disabled:opacity-50">
            {loading ? "Creating Account..." : "Create Account"} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-white/40 text-xs text-center">
          Already have an account? <Link href="/login" className="text-white font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
