"use client";

import Link from "next/link";
import { User, Mail, Lock, Building2, ShieldCheck, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#1a0b2e] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl overflow-hidden relative z-10">
        
        {/* Left Side: Info */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-purple-600 to-blue-700 text-white">
          <div className="space-y-6">
            <Link href="/" className="flex items-center justify-center w-12 h-12 border-2 border-white rounded-lg">
              <span className="font-black text-xl tracking-tighter">MF</span>
            </Link>
            <h2 className="text-4xl font-black leading-tight">Join the World&apos;s Leading Commodity Platform.</h2>
            <p className="text-white/80 font-medium">Get exclusive access to real-time prices, expert analysis, and predictive modeling.</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <p className="text-sm font-medium">Enterprise-grade security and data privacy.</p>
            </div>
            <div className="pt-6 border-t border-white/20 text-xs text-white/50">
              Trusted by 10,000+ professionals worldwide.
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-12 space-y-8 bg-white/5">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white">Create Account</h1>
            <p className="text-white/50 text-sm">Start your 14-day free trial today.</p>
          </div>

          <form className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">First Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="text" placeholder="John" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Last Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                  <input type="text" placeholder="Doe" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Work Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="email" placeholder="john@company.com" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Company Name</label>
              <div className="relative">
                <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="text" placeholder="Acme Corp" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-white/40 ml-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input type="password" placeholder="••••••••" className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" />
              </div>
            </div>

            <button className="w-full bg-white text-purple-900 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-xl shadow-white/5 group mt-4">
              Get Started Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="text-center">
            <p className="text-white/40 text-xs">
              Already have an account? <Link href="/login" className="text-white font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
