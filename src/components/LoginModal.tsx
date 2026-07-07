import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, Mail, CheckCircle2, ArrowRight } from 'lucide-react';

interface LoginModalProps {
  emailInput: string;
  setEmailInput: (val: string) => void;
  passwordInput: string;
  setPasswordInput: (val: string) => void;
  captchaInput: string;
  setCaptchaInput: (val: string) => void;
  captchaAnswer: string;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  onLoginSubmit: (e: React.FormEvent) => void;
  onReturnToLanding: () => void;
  errorMsg: string | null;
}

export default function LoginModal({
  emailInput,
  setEmailInput,
  passwordInput,
  setPasswordInput,
  captchaInput,
  setCaptchaInput,
  captchaAnswer,
  showPassword,
  setShowPassword,
  onLoginSubmit,
  onReturnToLanding,
  errorMsg,
}: LoginModalProps) {
  return (
    <div className="fixed inset-0 bg-[#0A0E1A]/10 backdrop-blur-xl flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_16px_48px_rgba(229,198,193,0.3)] rounded-2xl p-6 relative overflow-hidden"
      >
        {/* Glow vector back */}
        <div className="absolute -right-12 -top-12 w-32 h-32 bg-gradient-to-tr from-pink-400 to-purple-400 opacity-20 blur-2xl rounded-full"></div>
        <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-gradient-to-tr from-yellow-300 to-pink-400 opacity-20 blur-2xl rounded-full"></div>

        <form onSubmit={onLoginSubmit} className="space-y-5 relative">
          <div className="text-center space-y-2">
            <div className="inline-flex bg-pink-50 border border-pink-100 p-2.5 rounded-full mb-1">
              <Shield className="w-6 h-6 text-pink-500" />
            </div>
            <h2 className="text-xl font-bold font-sans text-slate-800">Secure Gateway Access</h2>
            <p className="text-xs text-slate-400 font-mono">RetailOS Terminal Multi-factor Gatekeeper</p>
          </div>

          {errorMsg && (
            <div className="bg-red-50 border border-red-100 text-red-500 text-[11px] p-3 rounded-lg text-center font-semibold font-sans">
              {errorMsg}
            </div>
          )}

          <div className="space-y-4">
            {/* Email input */}
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-bold">Operator Signature (Email)</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="operator@retailos.net"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="bg-white/90 border border-[#E5C6C1]/60 text-xs pl-8 pr-3 py-2.5 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:text-slate-900 focus:ring-2 focus:ring-pink-300 focus:border-pink-400 w-full h-11"
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-4" />
              </div>
            </div>

            {/* Password input */}
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-bold">Passphrase Token</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="bg-white/90 border border-[#E5C6C1]/60 text-xs pl-8 pr-10 py-2.5 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:text-slate-900 focus:ring-2 focus:ring-pink-300 focus:border-pink-400 w-full h-11"
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-4" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CAPTCHA validation */}
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-bold">
                MFA Crypt Captcha: Calculate 3 + 4
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Enter captcha answer..."
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  className="bg-white/90 border border-[#E5C6C1]/60 text-xs px-3 py-2.5 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:text-slate-900 focus:ring-2 focus:ring-pink-300 focus:border-pink-400 w-full font-mono h-11"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] hover:opacity-95 text-white font-semibold text-xs py-3.5 rounded-xl transition duration-200 shadow-md cursor-pointer h-12 flex items-center justify-center gap-1.5 mt-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Initiate Secure Handshake</span>
          </button>

          <button
            type="button"
            onClick={onReturnToLanding}
            className="w-full text-[#E5C6C1] border border-[#E5C6C1]/40 bg-white/70 backdrop-blur-xl hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(229,198,193,0.18)] transition-transform duration-300 ease-out font-semibold text-xs py-3 rounded-xl mt-3 flex items-center justify-center gap-2 shadow-sm"
          >
            <ArrowRight className="w-4 h-4 rotate-180 text-slate-500" />
            <span>Return to Main Hub</span>
          </button>

          <p className="text-[9px] text-slate-400 font-mono text-center pt-2">
            Default credentials: <span className="font-semibold text-slate-500">haseemalik315@gmail.com</span> / password
          </p>
        </form>
      </motion.div>
    </div>
  );
}
