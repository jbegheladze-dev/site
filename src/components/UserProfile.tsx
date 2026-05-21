import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  Mail,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  ThumbsUp,
  ExternalLink,
  Milestone,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { User, Problem, Solution, Comment } from '../types';
import { formatMathText } from './ProblemCard';

interface UserProfileProps {
  username: string;
  users: User[];
  problems: Problem[];
  solutions: Record<string, Solution[]>;
  comments: Record<string, Comment[]>;
  onBack: () => void;
  onSelectProblem: (problemId: string) => void;
  currentUser: User | null;
}

export default function UserProfile({
  username,
  users,
  problems,
  solutions,
  comments,
  onBack,
  onSelectProblem,
  currentUser,
}: UserProfileProps) {
  // Find the exact user object inside the system
  const userProfile = users.find(u => u.username === username);

  // Active tab state
  const [activeTab, setActiveTab] = useState<'problems' | 'solutions' | 'comments'>('problems');

  // Relational data filters
  // 1. Uploaded Problems
  const userProblems = problems.filter(p => p.author === username);

  // 2. Solutions Shared
  const userSolutions: Array<{ solution: Solution; problemTitle: string }> = [];
  Object.entries(solutions).forEach(([probId, list]) => {
    list.forEach(sol => {
      if (sol.author === username) {
        // Find corresponding problem title
        const associatedProblem = problems.find(p => p.id === probId);
        userSolutions.push({
          solution: sol,
          problemTitle: associatedProblem ? associatedProblem.title : 'უცნობი ამოცანა'
        });
      }
    });
  });

  // 3. Comments Posted
  const userComments: Array<{ comment: Comment; problemId: string; problemTitle: string }> = [];
  Object.entries(comments).forEach(([probId, list]) => {
    list.forEach(comm => {
      if (comm.author === username) {
        const associatedProblem = problems.find(p => p.id === probId);
        userComments.push({
          comment: comm,
          problemId: probId,
          problemTitle: associatedProblem ? associatedProblem.title : 'უცნობი ამოცანა'
        });
      }
    });
  });

  // Helper date formatter
  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('ka-GE', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return isoStr;
    }
  };

  // Safe fallback if user state can't be fetched
  const reputation = userProfile ? userProfile.reputation : 0;
  const rank = reputation >= 100 ? 'მათემატიკის ექსპერტი' : 'საზოგადოების წევრი';
  const rankClass = reputation >= 100 
    ? 'bg-amber-500/10 text-amber-700 border-amber-500/20' 
    : 'bg-indigo-500/10 text-indigo-700 border-indigo-500/20';

  return (
    <div id="user-profile-view" className="space-y-6">
      {/* Navigation Top controls */}
      <button
        id="profile-back-btn"
        onClick={onBack}
        className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 cursor-pointer transition-colors"
      >
        <ArrowLeft className="h-4 w-4 text-slate-500 group-hover:translate-x-[-2px] transition-transform" />
        უკან დაბრუნება
      </button>

      {/* Profile Header Deck */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs relative overflow-hidden">
        {/* Abstract mathematical watermark in background for math spirit */}
        <div className="absolute right-0 top-0 text-[140px] font-mono font-black text-slate-50 pointer-events-none translate-x-6 translate-y-[-40px]">
          π
        </div>

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* User badge identity info */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-indigo-600 text-white font-black text-2xl md:text-3xl shadow-lg ring-4 ring-indigo-50">
              {username ? username[0].toUpperCase() : 'U'}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  {username}
                </h2>
                <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold ${rankClass}`}>
                  {rank}
                </span>
                {currentUser?.username === username && (
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-extrabold text-emerald-800 uppercase tracking-wider">
                    შენი პროფილი
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 max-w-[240px] truncate flex items-center gap-1.5 pt-0.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {userProfile ? userProfile.email : 'public-profile@math.ge'}
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                რეგისტრაციის თარიღი: {userProfile ? formatDate(userProfile.registeredAt) : 'უცნობი თარიღი'}
              </p>
            </div>
          </div>

          {/* Overall Reputation and Status points */}
          <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-100 p-4 shrink-0 flex items-center gap-3.5 min-w-[200px] shadow-2xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">საერთო რეპუტაცია</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight font-mono">
                {reputation} <span className="text-sm font-semibold text-indigo-650">ქულა</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contribution Stats breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total uploaded problems */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ატვირთული</p>
            <p className="text-base font-bold text-slate-800 font-mono">
              {userProblems.length} <span className="text-[10px] font-semibold text-slate-500">ამოცანა</span>
            </p>
          </div>
        </div>

        {/* Total Solutions uploaded */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ამოხსნილი</p>
            <p className="text-base font-bold text-slate-800 font-mono">
              {userSolutions.length} <span className="text-[10px] font-semibold text-slate-500">გზა</span>
            </p>
          </div>
        </div>

        {/* Total Comments posted */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">კომენტარები</p>
            <p className="text-base font-bold text-slate-800 font-mono">
              {userComments.length} <span className="text-[10px] font-semibold text-slate-500">ნაწერები</span>
            </p>
          </div>
        </div>

        {/* Average Problem Rating points received */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600">
            <ThumbsUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ამოცანის რეიტინგები</p>
            <p className="text-base font-bold text-slate-800 font-mono">
              {userProblems.length > 0 
                ? (userProblems.reduce((acc, current) => acc + current.ratingValue, 0) / userProblems.length).toFixed(1)
                : '0.0'
              } <span className="text-[10px] font-semibold text-slate-500">საშ.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Contributions Table with Interactive Tabbing section */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        {/* Tabs switcher */}
        <div className="border-b border-slate-100 p-4 pb-0 flex gap-4">
          <button
            onClick={() => setActiveTab('problems')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'problems'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            ატვირთული ამოცანები ({userProblems.length})
          </button>

          <button
            onClick={() => setActiveTab('solutions')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'solutions'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            ავტორის ამონახსნები ({userSolutions.length})
          </button>

          <button
            onClick={() => setActiveTab('comments')}
            className={`pb-3 text-xs md:text-sm font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'comments'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            კომენტარები დისკუსიაში ({userComments.length})
          </button>
        </div>

        {/* Tab contents */}
        <div className="p-5 md:p-6 min-h-[250px]">
          
          {/* Output 1: Uploaded Problems List */}
          {activeTab === 'problems' && (
            userProblems.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10 space-y-2">
                <HelpCircle className="h-10 w-10 text-slate-300" />
                <p className="text-sm font-medium">ამ მომხმარებელს ჯერ არ აუტვირთავს მათემატიკური ამოცანა.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userProblems.map((prob) => {
                  const getCategoryTheme = (cat: string) => {
                    switch (cat) {
                      case 'ალგებრა': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
                      case 'გეომეტრია': return 'bg-amber-50 text-amber-700 border-amber-200';
                      case 'რიცხვთა თეორია': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
                      case 'კომბინატორიკა': return 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200';
                      case 'ანალიზი': return 'bg-rose-50 text-rose-700 border-rose-200';
                      default: return 'bg-slate-100 text-slate-700 border-slate-200';
                    }
                  };

                  return (
                    <div
                      key={prob.id}
                      onClick={() => onSelectProblem(prob.id)}
                      className="group flex flex-col justify-between rounded-xl border border-slate-150 bg-slate-50/50 hover:bg-white hover:shadow-sm hover:border-indigo-300 p-4 transition-all cursor-pointer text-left overflow-hidden relative"
                    >
                      <div>
                        {/* Upper indicators */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`rounded-full border px-2 py-0.2 text-[10px] font-semibold ${getCategoryTheme(prob.category)}`}>
                            {prob.category}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {formatDate(prob.createdAt)}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 line-clamp-1 flex items-center justify-between gap-1 transition-colors">
                          {prob.title}
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h4>

                        {/* Snippet preview */}
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1 px-1">
                          {formatMathText(prob.statement)}
                        </p>
                      </div>

                      {/* Lower metrics stats info */}
                      <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold border-t border-slate-100 mt-3 pt-2">
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-3.5 w-3.5 text-indigo-500" />
                          რეიტინგი: <span className="text-slate-700 font-bold">{prob.ratingValue}</span>
                        </span>
                        <span>•</span>
                        <span>{prob.solutionsCount} ამონახსნი</span>
                        <span>•</span>
                        <span>{prob.commentsCount} კომენტარი</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* Output 2: Shared Solutions List */}
          {activeTab === 'solutions' && (
            userSolutions.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10 space-y-2">
                <HelpCircle className="h-10 w-10 text-slate-300" />
                <p className="text-sm font-medium">ამ მომხმარებელს ჯერ არ გამოუქვეყნებია ალტერნატიული ამონახსნი.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userSolutions.map(({ solution, problemTitle }) => (
                  <div
                    key={solution.id}
                    onClick={() => onSelectProblem(solution.problemId)}
                    className="group border border-slate-150 bg-slate-50/50 hover:bg-white hover:shadow-xs hover:border-indigo-300 rounded-xl p-4.5 transition-all text-left cursor-pointer border-l-4 border-l-emerald-500"
                  >
                    {/* Header: problem solving tracker */}
                    <div className="flex items-center justify-between gap-2 border-b border-indigo-100/50 pb-2 mb-2">
                      <div className="flex items-center gap-1 bg-indigo-50/65 px-2 py-0.5 rounded-sm">
                        <Milestone className="h-3 w-3 text-indigo-600" />
                        <span className="text-[10px] text-indigo-800 font-bold">ამოცანა:</span>
                        <span className="text-[10px] font-bold text-slate-800 max-w-[200px] truncate">{problemTitle}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{formatDate(solution.createdAt)}</span>
                    </div>

                    {/* Short optional explanation */}
                    {solution.explanation && (
                      <p className="text-[11px] font-bold text-slate-600 mb-1.5 italic">
                        {solution.explanation}
                      </p>
                    )}

                    {/* Actual steps code layout */}
                    <div className="text-xs text-slate-700 line-clamp-3 bg-slate-50/70 p-2.5 rounded border border-slate-100 whitespace-pre-wrap leading-relaxed font-sans">
                      {formatMathText(solution.content)}
                    </div>

                    {/* Footer stats metric */}
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 hover:text-indigo-600 transition-colors">
                      <span className="flex items-center gap-1.5 font-bold">
                        <ThumbsUp className="h-3 w-3 text-emerald-500" />
                        რეიტინგი: <span className="text-slate-700 font-bold">{solution.ratingValue}</span>
                      </span>
                      <span className="text-[10px] font-bold text-indigo-600 flex items-center gap-0.5">
                        გადადი ამოცანაზე
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Output 3: Comments list */}
          {activeTab === 'comments' && (
            userComments.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10 space-y-2">
                <HelpCircle className="h-10 w-10 text-slate-300" />
                <p className="text-sm font-medium">ამ მომხმარებელს ჯერ არ დაუტოვებია კომენტარი.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {userComments.map(({ comment, problemId, problemTitle }) => (
                  <div
                    key={comment.id}
                    onClick={() => onSelectProblem(problemId)}
                    className="group border border-slate-150 bg-slate-50/50 hover:bg-white hover:shadow-xs hover:border-indigo-300 rounded-xl p-4 transition-all text-left cursor-pointer border-l-4 border-l-slate-300"
                  >
                    {/* Header containing relation tag */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1 bg-slate-100 px-2.0 py-0.5 rounded-sm">
                        <MessageSquare className="h-3 w-3 text-slate-500" />
                        <span className="text-[10px] text-slate-600 font-bold">ამოცანა:</span>
                        <span className="text-[10px] font-bold text-slate-800 max-w-[200px] truncate">{problemTitle}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{formatDate(comment.createdAt)}</span>
                    </div>

                    {/* Comment text body content */}
                    <p className="text-xs text-slate-700 font-sans tracking-tight px-1 font-medium bg-slate-50/50 py-2 rounded">
                      „{comment.content}“
                    </p>

                    {/* Navigation prompt footer */}
                    <div className="flex justify-end text-[10px] text-slate-400 font-semibold mt-2 group-hover:text-indigo-600 transition-colors">
                      <span className="flex items-center gap-0.5 font-bold text-indigo-500">
                        სრული დისკუსიის ნახვა
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

        </div>
      </div>
    </div>
  );
}
