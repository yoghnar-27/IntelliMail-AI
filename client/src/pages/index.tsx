import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Sparkles, ShieldCheck, Mail, Wand2, Zap, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function LandingPage() {
  const router = useRouter();
  const { loginDemo, isLoading } = useAuthStore();

  const handleDemoClick = async () => {
    await loginDemo();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <nav className="h-20 border-b border-slate-800/80 px-8 flex items-center justify-between backdrop-blur-md sticky top-0 z-50 bg-slate-950/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-glow">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">IntelliMail AI</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleDemoClick}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-all"
          >
            Instant Demo Mode
          </button>

          <Link
            href="/login"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs shadow-glow transition-all"
          >
            <span>Connect Gmail</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-24 text-center max-w-5xl mx-auto space-y-8 overflow-hidden">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Next-Generation AI Email Assistant powered by Google Gemini</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Supercharge your Gmail Inbox with <br />
          <span className="gradient-text">Instant AI Summaries & Smart Drafts</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Read thread summaries in seconds, generate context-aware replies in your choice of tone, and maintain full control before sending—all without exposing your Gmail password.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/login"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm shadow-glow transition-all transform hover:-translate-y-0.5"
          >
            <Mail className="w-5 h-5" />
            <span>Sign In with Google OAuth</span>
          </Link>

          <button
            onClick={handleDemoClick}
            disabled={isLoading}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-all"
          >
            <Wand2 className="w-5 h-5 text-purple-400" />
            <span>Try Interactive Demo Inbox</span>
          </button>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="px-6 py-16 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl glass-panel space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Email Summarizer</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Extract key points, action items, and deadlines from long message threads instantly using Google Gemini AI.
            </p>
          </div>

          <div className="p-8 rounded-2xl glass-panel space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold">
              <Wand2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Tone-Aware Reply Generator</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generate draft responses tailored to Professional, Friendly, Formal, or Concise tones with optional custom instructions.
            </p>
          </div>

          <div className="p-8 rounded-2xl glass-panel space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">100% Secure Google OAuth</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We never request or store your Gmail password. Access tokens are encrypted at rest with AES-256 and stored securely.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-slate-800 text-center text-xs text-slate-500">
        <p>© 2026 IntelliMail AI. All rights reserved. Built with Next.js, Express, MongoDB, and Gemini API.</p>
      </footer>
    </div>
  );
}
