/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Lock, Eye, EyeOff, KeyRound, Sparkles, LogIn } from 'lucide-react';
import { AppView, User } from '../types';
import { getAssetUrl } from '../utils';

interface LoginViewProps {
  setView: (view: AppView) => void;
  onLoginSuccess: (email: string) => void;
  registeredUsers: User[];
}

export default function LoginView({ setView, onLoginSuccess, registeredUsers }: LoginViewProps) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please provide your explorer email');
      return;
    }
    if (!password) {
      setError('Please provide your password');
      return;
    }

    // Checking for hardcoded administrator credential
    if (email.toLowerCase() === 'admin' && password === 'admin') {
      setError('');
      onLoginSuccess('admin');
      return;
    }

    // Verify user is registered
    const matchedUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!matchedUser) {
      setError('No registered adventurer ledger found with this email. Please register first.');
      return;
    }

    // Checking the registered mystical password
    if (matchedUser.password && matchedUser.password !== password) {
      setError('Invalid mystical secret-word/password. Try again or check your scrolls.');
      return;
    }

    setError('');
    onLoginSuccess(matchedUser.email);
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] bg-zinc-950 text-zinc-150">
      
      {/* Split Grid: Left 45% (Image), Right 55% (Login Card) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto">
        
        {/* Left Side: Gorgeous landscape image panel with hanging wooden placard overlay */}
        <div className="hidden lg:block lg:col-span-5 relative overflow-hidden border-r border-zinc-900">
          <img
            src={getAssetUrl('guild-haven-tavern')}
            alt="Inn Scenery"
            className="w-full h-full object-cover object-right saturate-[1.05] animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#030303]/40 to-[#030303]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/50"></div>
          
          {/* Hanging custom wooden shield placard overlay matching screenshot 2 exactly */}
          <div className="absolute inset-y-0 left-12 flex items-center justify-center">
            <div className="relative p-6 px-8 bg-zinc-950/85 backdrop-blur-md border border-amber-500/20 max-w-xs text-center rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.9)] group">
              {/* Chains hanger representation */}
              <div className="absolute -top-12 left-1/4 -translate-y-1/2 w-[2px] h-12 bg-gradient-to-b from-zinc-700 to-amber-500/20"></div>
              <div className="absolute -top-12 right-1/4 -translate-y-1/2 w-[2px] h-12 bg-gradient-to-b from-zinc-700 to-amber-500/20"></div>

              {/* Gold Crest */}
              <div className="w-10 h-10 mx-auto rounded-full border border-amber-500/40 flex items-center justify-center bg-zinc-900 group-hover:scale-110 transition-transform">
                <span className="font-serif text-amber-400 text-xs font-bold font-serif select-none">G</span>
              </div>
              
              <h3 className="mt-4 font-serif text-xl tracking-[0.12em] font-medium text-amber-100 uppercase">
                Guild Haven
              </h3>
              <p className="font-sans font-semibold text-[0.55rem] tracking-[0.2em] text-amber-500 uppercase mt-1">
                Adventurer's Inn
              </p>
              
              <div className="my-3 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
              
              <p className="text-[0.62rem] text-zinc-400 select-none font-light leading-relaxed">
                "Welcome home, weary travelers. Rest and warm yourselves by the eternal hearth."
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Centered login container matching screenshot 2 */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-4 sm:px-12 md:px-20 py-12">
          
          {/* Card Border frame mimicking screenshot */}
          <div className="w-full max-w-xl bg-[#0c0c0e]/85 border border-zinc-900 hover:border-amber-500/10 rounded-2xl p-8 sm:p-11 shadow-[0_12px_45px_rgba(0,0,0,0.95)] relative overflow-hidden transition-all duration-300">
            {/* Ambient gold back glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.015] rounded-full blur-2xl"></div>

            {/* Diamond header decoration */}
            <div className="flex items-center gap-3 justify-center mb-5">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-500/30"></span>
              <span className="text-amber-500 text-xs font-serif select-none">❮ ⬥ ❯</span>
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-500/30"></span>
            </div>

            {/* Titles */}
            <div className="text-center space-y-2 mb-8">
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-amber-100/95 tracking-[0.05em]">
                Welcome Back!
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Sign in to continue your adventure at Guild Haven.
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3.5 bg-red-950/20 border border-red-900/30 text-[0.7rem] text-red-400 rounded-lg text-center flex items-center justify-center gap-2">
                <span>🛡️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Inputs Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Email Address */}
              <div className="space-y-2 text-left">
                <label className="text-[0.7rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Email Address or Explorer Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email or 'admin'"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-4 py-3.5 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <label className="text-[0.7rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-11 py-3.5 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                  {/* Eye Toggler */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-amber-100 transition-colors focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Action Button */}
              <button
                type="submit"
                className="w-full group relative flex items-center justify-center gap-2.5 py-4 bg-[#1e1333] border border-amber-500/25 hover:border-amber-500/60 text-amber-100 font-serif text-xs font-semibold uppercase tracking-[0.2em] rounded-lg shadow-[0_4px_20px_rgba(30,19,51,0.5)] cursor-pointer overflow-hidden transition-all duration-300"
              >
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <LogIn className="w-4 h-4 text-amber-500 group-hover:translate-x-0.5 transition-transform" />
                <span>Login</span>
              </button>

            </form>

            {/* Card segment footer accent */}
            <div className="mt-8 pt-6 border-t border-zinc-900/80 text-center flex flex-col items-center gap-4">
              <div className="w-2.5 h-2.5 bg-amber-500/20 rotate-45"></div>
              
              <p className="text-[0.72rem] text-zinc-500 font-mono">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setView('register')}
                  className="text-purple-400 font-bold hover:text-purple-300 cursor-pointer transition-colors"
                >
                  Register here
                </button>
              </p>
            </div>

          </div>

          {/* Global standard copyright lines matching Image 2 */}
          <div className="mt-12 text-[0.65rem] text-zinc-600 flex flex-wrap items-center justify-center gap-4 font-mono select-none">
            <span>© 2026 Guild Haven Adventurer's Inn. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <a href="#" className="hover:text-amber-400/80">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-amber-400/80">Terms of Service</a>
          </div>

        </div>

      </div>

    </div>
  );
}
