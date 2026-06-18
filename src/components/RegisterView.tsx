/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';
import { AppView } from '../types';
import { getAssetUrl } from '../utils';

interface RegisterViewProps {
  setView: (view: AppView) => void;
  onRegisterSuccess: (name: string, email: string, password?: string) => void;
}

export default function RegisterView({ setView, onRegisterSuccess }: RegisterViewProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setError('Please provide your full explorer name');
      return;
    }
    if (!email) {
      setError('Please provide your explorer email');
      return;
    }
    if (password.length < 5) {
      setError('Your password must contain at least 5 mystical characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Your passwords do not match');
      return;
    }
    setError('');
    onRegisterSuccess(name, email, password);
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] bg-zinc-950 text-zinc-150">
      
      {/* Split Grid matching Register layout precisely */}
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto">
        
        {/* Left Side Scenery with placard */}
        <div className="hidden lg:block lg:col-span-5 relative overflow-hidden border-r border-zinc-900">
          <img
            src={getAssetUrl('guild-haven-tavern')}
            alt="Inn Scenery"
            className="w-full h-full object-cover object-right saturate-[1.05] animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#030303]/40 to-[#030303]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/50"></div>
          
          {/* Hanging Placard */}
          <div className="absolute inset-y-0 left-12 flex items-center justify-center">
            <div className="relative p-6 px-8 bg-zinc-950/85 backdrop-blur-md border border-amber-500/20 max-w-xs text-center rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.9)] group">
              <div className="absolute -top-12 left-1/4 -translate-y-1/2 w-[2px] h-12 bg-gradient-to-b from-zinc-700 to-amber-500/20"></div>
              <div className="absolute -top-12 right-1/4 -translate-y-1/2 w-[2px] h-12 bg-gradient-to-b from-zinc-700 to-amber-500/20"></div>

              <div className="w-10 h-10 mx-auto rounded-full border border-amber-500/40 flex items-center justify-center bg-zinc-900">
                <span className="font-serif text-amber-400 text-xs font-bold font-serif">G</span>
              </div>
              
              <h3 className="mt-4 font-serif text-xl tracking-[0.12em] font-medium text-amber-100 uppercase">
                Guild Haven
              </h3>
              <p className="font-sans font-semibold text-[0.55rem] tracking-[0.2em] text-amber-500 uppercase mt-1">
                Adventurer's Inn
              </p>
              
              <div className="my-3 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
              
              <p className="text-[0.62rem] text-zinc-400 select-none font-light leading-relaxed">
                "Join our roster of legendary adventurers and unlock magical benefits, room discounts, and first-dibs on high chambers."
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Register form container */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-4 sm:px-12 md:px-20 py-12">
          
          {/* Card Border Frame */}
          <div className="w-full max-w-xl bg-[#0c0c0e]/85 border border-zinc-900 hover:border-amber-500/10 rounded-2xl p-8 sm:p-11 shadow-[0_12px_45px_rgba(0,0,0,0.95)] relative overflow-hidden transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.015] rounded-full blur-2xl"></div>

            {/* Diamond Header Ornament */}
            <div className="flex items-center gap-3 justify-center mb-5">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-500/30"></span>
              <span className="text-amber-500 text-xs font-serif select-none">❮ ⬥ ❯</span>
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-500/30"></span>
            </div>

            {/* Titles */}
            <div className="text-center space-y-2 mb-8">
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-amber-100/95 tracking-[0.05em]">
                Create Your Account
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Join Guild Haven and start your adventure.
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3.5 bg-red-950/20 border border-red-900/30 text-[0.7rem] text-red-400 rounded-lg text-center flex items-center justify-center gap-2">
                <span>🛡️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Registration Input Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name Input */}
              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-4 py-3.5 text-xs text-amber-100 placeholder-zinc-650 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email Address Input */}
              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-4 py-3.5 text-xs text-amber-100 placeholder-zinc-650 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Create a password"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-11 py-3.5 text-xs text-amber-100 placeholder-zinc-650 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-amber-100 transition-colors focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-1.5 text-left">
                <label className="text-[0.68rem] font-semibold tracking-wider text-zinc-400 uppercase select-none font-mono">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-600">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Confirm your password"
                    className="w-full bg-[#060607] border border-zinc-800 focus:border-amber-500/50 rounded-lg pl-11 pr-11 py-3.5 text-xs text-amber-100 placeholder-zinc-650 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-amber-100 transition-colors focus:outline-none focus:ring-0 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* REGISTER Submit Button */}
              <button
                type="submit"
                className="w-full group relative flex items-center justify-center gap-2.5 py-4 bg-[#1e1333] border border-amber-500/25 hover:border-amber-500/60 text-amber-100 font-serif text-xs font-semibold uppercase tracking-[0.2em] rounded-lg shadow-[0_4px_20px_rgba(30,19,51,0.5)] cursor-pointer overflow-hidden transition-all duration-300 mt-2"
              >
                <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <UserPlus className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-all" />
                <span>Register</span>
              </button>

            </form>

            {/* Alternation navigation links */}
            <div className="mt-8 pt-5 border-t border-zinc-900/80 text-center flex flex-col items-center gap-4">
              <div className="w-2.5 h-2.5 bg-amber-500/20 rotate-45"></div>
              
              <p className="text-[0.72rem] text-zinc-500 font-mono">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setView('login')}
                  className="text-purple-400 font-bold hover:text-purple-300 transition-colors cursor-pointer"
                >
                  Login here
                </button>
              </p>
            </div>

          </div>

          {/* Copyright lines */}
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
