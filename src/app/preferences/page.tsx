"use client";

import { useState } from "react";
import { Mail, Bell, Shield, Check } from "lucide-react";

export default function PreferencesPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-2xl bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden">
        <div className="p-10 md:p-16 space-y-12">
          <div className="space-y-4">
            <h1 className="text-3xl font-black text-gray-900">Email Preferences</h1>
            <p className="text-gray-500 font-medium">Control the market intelligence you receive from Minematelferti.</p>
          </div>

          <div className="space-y-10">
            {/* Category 1 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-purple-600" />
                <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest">Market Newsletters</h3>
              </div>
              <div className="space-y-4">
                <PreferenceToggle title="Daily Market Pulse" description="A morning summary of the world's commodity markets." checked={true} />
                <PreferenceToggle title="Weekly Strategic Review" description="Deep-dive analysis into market drivers and price moves." checked={true} />
                <PreferenceToggle title="Regional Updates" description="Focused insights for Europe, Asia, and the Americas." checked={false} />
              </div>
            </div>

            {/* Category 2 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-purple-600" />
                <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest">Alerts & Notifications</h3>
              </div>
              <div className="space-y-4">
                <PreferenceToggle title="Price Benchmarking Alerts" description="Instant notifications when key indices hit your targets." checked={true} />
                <PreferenceToggle title="Webinar & Event Invites" description="Early access to our global expert panels." checked={true} />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Shield size={14} />
              <span>We never share your email with third parties.</span>
            </div>
            <button 
              onClick={handleSave}
              className={`px-10 py-4 rounded-2xl font-black text-sm transition-all flex items-center gap-2 ${
                saved ? 'bg-green-500 text-white' : 'bg-gray-900 text-white hover:bg-gray-800 shadow-xl shadow-gray-200'
              }`}
            >
              {saved ? <><Check size={18} /> Preferences Saved</> : "Update Preferences"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const PreferenceToggle = ({ title, description, checked }: { title: string; description: string; checked: boolean }) => {
  const [isChecked, setIsChecked] = useState(checked);
  return (
    <div className="flex items-start justify-between gap-6 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
      <div className="space-y-1">
        <h4 className="font-bold text-gray-900">{title}</h4>
        <p className="text-xs text-gray-400 font-medium">{description}</p>
      </div>
      <button 
        onClick={() => setIsChecked(!isChecked)}
        className={`w-12 h-6 rounded-full relative transition-colors ${isChecked ? 'bg-purple-600' : 'bg-gray-200'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isChecked ? 'left-7' : 'left-1'}`}></div>
      </button>
    </div>
  );
};
