import React, { useState } from 'react';
import { Search, User as UserIcon, LogOut, PlusCircle, SwitchCamera, MessageSquare, Award } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenUpload: () => void;
  registeredUsers: User[];
  onSwitchUser: (userId: string) => void;
  onViewProfile: (username: string) => void;
  onGoHome: () => void;
}

export default function Navbar({
  currentUser,
  searchQuery,
  setSearchQuery,
  onOpenAuth,
  onLogout,
  onOpenUpload,
  registeredUsers,
  onSwitchUser,
  onViewProfile,
  onGoHome,
}: NavbarProps) {
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and brand name clickable */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-2 cursor-pointer text-left focus:outline-hidden"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
            <span className="font-mono text-xl font-bold">∑</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              მათემატიკის პორტალი
            </h1>
            <p className="hidden text-[10px] text-slate-500 sm:block font-mono">
              მომხმარებელთა საზოგადოება
            </p>
          </div>
        </button>

        {/* Live Search Bar */}
        <div id="nav-search-wrapper" className="relative mx-4 flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            id="search-input"
            type="text"
            placeholder="მოძებნე ამოცანა ან სათაური..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-slate-300 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Action Controls & Authentication */}
        <div id="nav-actions-wrapper" className="flex items-center gap-3">
          {currentUser && (
            <button
              id="upload-problem-btn"
              onClick={onOpenUpload}
              className="hidden items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 active:bg-indigo-700 sm:flex cursor-pointer transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              ამოცანის ატვირთვა
            </button>
          )}

          {currentUser ? (
            <div className="relative">
              <button
                id="user-profile-toggle"
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5 pr-3 hover:bg-slate-100 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-bold">
                  {currentUser.username[0].toUpperCase()}
                </div>
                <div className="text-left text-xs">
                  <p className="font-semibold text-slate-800 tracking-tight max-w-[100px] truncate">
                    {currentUser.username}
                  </p>
                  <div className="flex items-center text-amber-600 gap-0.5 font-semibold text-[10px]">
                    <Award className="h-3 w-3" />
                    <span>{currentUser.reputation} ქულა</span>
                  </div>
                </div>
              </button>

              {/* User Dropdown with User Swapping simulation */}
              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-black/5">
                  <div className="border-b border-slate-100 px-3 py-2 flex items-center justify-between gap-1.5">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 font-medium">საკუთარი პროფილი</p>
                      <p className="font-semibold text-slate-800 text-xs truncate max-w-[130px]">{currentUser.email}</p>
                    </div>
                    <button
                      title="ჩემი პროფილის ნახვა"
                      id="view-my-profile-btn"
                      onClick={() => {
                        onViewProfile(currentUser.username);
                        setShowUserDropdown(false);
                      }}
                      className="rounded-lg bg-indigo-50 border border-indigo-150 text-indigo-700 px-2.5 py-1 text-[10px] font-bold hover:bg-indigo-100 cursor-pointer transition-colors shrink-0"
                    >
                      ნახვა
                    </button>
                  </div>

                  {/* Simulator option to play with distinct user perspectives */}
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <SwitchCamera className="h-3 w-3" />
                      შეცვალე მომხმარებელი (ტესტირება)
                    </p>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                      {registeredUsers.map((u) => (
                        <button
                          key={u.id}
                          onClick={() => {
                            onSwitchUser(u.id);
                            setShowUserDropdown(false);
                          }}
                          className={`w-full flex items-center justify-between text-left text-xs px-2 py-1 rounded-sm hover:bg-slate-50 transition-colors ${
                            u.id === currentUser.id ? 'bg-indigo-50/50 font-semibold text-indigo-600' : 'text-slate-600'
                          }`}
                        >
                          <span className="truncate">{u.username}</span>
                          <span className="text-[10px] text-slate-400 font-mon font-semibold">({u.reputation} ★)</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={onLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-slate-700 text-xs font-medium hover:bg-rose-50 hover:text-rose-600 transition-colors text-left mt-1"
                  >
                    <LogOut className="h-3.5 w-3.5 text-rose-500" />
                    გასვლა
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              id="auth-trigger-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 active:bg-slate-100 cursor-pointer transition-colors"
            >
              <UserIcon className="h-4 w-4 text-slate-400" />
              შესვლა / რეგისტრაცია
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
