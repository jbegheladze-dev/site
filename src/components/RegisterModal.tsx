import React, { useState } from 'react';
import { X, UserPlus, LogIn, Mail, User as UserIcon, Award } from 'lucide-react';
import { User } from '../types';

interface RegisterModalProps {
  onClose: () => void;
  onRegister: (username: string, email: string) => void;
  onLogin: (username: string) => boolean; // returns true if success
  registeredUsers: User[];
}

export default function RegisterModal({ onClose, onRegister, onLogin, registeredUsers }: RegisterModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login form states
  const [loginUsername, setLoginUsername] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register form states
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regError, setRegError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUsername.trim()) {
      setLoginError('გთხოვთ შეიყვანოთ მომხმარებლის სახელი');
      return;
    }
    
    const success = onLogin(loginUsername.trim());
    if (success) {
      onClose();
    } else {
      setLoginError('მომხმარებელი ამ სახელით ვერ მოიძებნა. სცადეთ რეგისტრაცია ან აირჩიეთ სიიდან.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername.trim() || !regEmail.trim()) {
      setRegError('გთხოვთ შეავსოთ ყველა ველი');
      return;
    }
    
    // Check if username already exists
    const exists = registeredUsers.some(u => u.username.toLowerCase() === regUsername.trim().toLowerCase());
    if (exists) {
      setRegError('ეს სახელი უკვე დაკავებულია, გთხოვთ აირჩიოთ სხვა სახელი');
      return;
    }

    onRegister(regUsername.trim(), regEmail.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 animate-scaleUp">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-slate-150 px-5 py-4 bg-slate-50/50">
          <h2 className="text-base font-bold text-slate-900 tracking-tight">
            მომხმარებელთა ცენტრი
          </h2>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab triggers */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => {
              setActiveTab('login');
              setLoginError('');
            }}
            className={`flex-1 py-3 text-center text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'login'
                ? 'border-indigo-600 text-indigo-600 font-bold bg-indigo-50/10'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <LogIn className="h-4 w-4" />
              შესვლა
            </div>
          </button>
          
          <button
            onClick={() => {
              setActiveTab('register');
              setRegError('');
            }}
            className={`flex-1 py-3 text-center text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'register'
                ? 'border-indigo-600 text-indigo-600 font-bold bg-indigo-50/10'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <UserPlus className="h-4 w-4" />
              რეგისტრაცია
            </div>
          </button>
        </div>

        {/* Tab content bodies */}
        <div className="p-6">
          {activeTab === 'login' ? (
            <div className="space-y-4">
              <form onSubmit={handleLoginSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-600">მომხმარებლის სახელი</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <UserIcon className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="მაგ. ირაკლი_კობახიძე"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                {loginError && <p className="text-xs text-rose-500 font-semibold">{loginError}</p>}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 py-2 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors cursor-pointer"
                >
                  ავტორიზაცია
                </button>
              </form>

              {/* Direct Quick Swapping drawer for evaluation */}
              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold text-slate-400 mb-2 font-sans">
                  აირჩიე არსებული ექსპერტი სწრაფი ტესტირებისთვის:
                </p>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {registeredUsers.slice(0, 4).map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        onLogin(user.username);
                        onClose();
                      }}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-2 text-left hover:border-indigo-300 hover:bg-indigo-50/30 transition-all text-xs"
                    >
                      <span className="font-semibold text-slate-700 truncate">{user.username}</span>
                      <span className="text-[10px] text-amber-600 font-bold font-mono">★{user.reputation}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-600">მომხმარებლის უნიკალური სახელი</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <UserIcon className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="მაგ. ლევანი_15"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>
                <p className="text-[10px] text-slate-400">არ გამოიყენოთ დაშორებები (სირბილები)</p>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-600 font-sans">ელ-ფოსტა</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="levani@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {regError && <p className="text-xs text-rose-500 font-semibold">{regError}</p>}

              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                მომხმარებლის შექმნა და შესვლა
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
