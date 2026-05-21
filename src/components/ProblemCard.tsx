import React from 'react';
import { MessageSquare, CheckCircle, ChevronUp, ChevronDown, Award, Calendar, ExternalLink } from 'lucide-react';
import { Problem, User } from '../types';

interface ProblemCardProps {
  key?: string;
  problem: Problem;
  currentUser: User | null;
  onSelect: (problemId: string) => void;
  onVote: (problemId: string, direction: 'up' | 'down') => void;
  onViewAuthor?: (author: string) => void;
}

// Helper to format/enhance simple inline formulas between '$'
export function formatMathText(text: string): React.ReactNode[] {
  const parts = text.split(/(\$[^\$]+\$)/g);
  return parts.map((part, index) => {
    if (part.startsWith('$') && part.endsWith('$')) {
      const mathContent = part.slice(1, -1);
      return (
        <code
          key={index}
          className="mx-0.5 px-1.5 py-0.5 rounded-sm bg-indigo-50 font-mono text-xs font-semibold text-indigo-700 border border-indigo-100"
        >
          {mathContent}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function ProblemCard({ problem, currentUser, onSelect, onVote, onViewAuthor }: ProblemCardProps) {
  const hasUpvoted = currentUser ? problem.votedUsers[currentUser.username] === 'up' : false;
  const hasDownvoted = currentUser ? problem.votedUsers[currentUser.username] === 'down' : false;

  // Colors based on category
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'ალგებრა':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'გეომეტრია':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'რიცხვთა თეორია':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'კომბინატორიკა':
        return 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200';
      case 'ანალიზი':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  // Badge colors based on difficulty
  const getDifficultyTheme = (diff: string) => {
    switch (diff) {
      case 'მარტივი':
        return 'bg-blue-100 text-blue-800';
      case 'საშუალო':
        return 'bg-amber-100 text-amber-800';
      case 'რთული':
        return 'bg-rose-100 text-rose-800';
      case 'ოლიმპიური':
        return 'bg-purple-100 text-purple-800 animate-pulse';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  // Simple relative date helper
  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('ka-GE', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return isoStr;
    }
  };

  return (
    <div
      id={`problem-card-${problem.id}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:translate-y-[-2px] hover:border-slate-300 hover:shadow-md glow-indigo"
    >
      <div className="flex-1">
        {/* Category & Difficulty Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getCategoryTheme(problem.category)}`}>
            {problem.category}
          </span>
          <span className={`rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${getDifficultyTheme(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
        </div>

        {/* Title */}
        <button
          onClick={() => onSelect(problem.id)}
          className="group/title text-left block w-full outline-hidden mb-2"
        >
          <h3 className="text-base font-bold text-slate-900 group-hover/title:text-indigo-600 tracking-tight transition-colors line-clamp-1 flex items-center gap-1">
            {problem.title}
            <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover/title:opacity-100 text-indigo-500 transition-all ml-1" />
          </h3>
        </button>

        {/* Snippet representation */}
        <div className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">
          {formatMathText(problem.statement)}
        </div>
      </div>

      {/* Meta Footer */}
      <div className="border-t border-slate-100 pt-3 flex items-center justify-between gap-3 text-xs text-slate-500">
        {/* Left: Voting panel (Direct Interaction) */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-100 bg-slate-50/50 p-1">
          <button
            title="მოგეწონა ამოცანა?"
            onClick={(e) => {
              e.stopPropagation();
              onVote(problem.id, 'up');
            }}
            className={`rounded-md p-1 transition-all ${
              hasUpvoted ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-slate-100 hover:text-indigo-600 text-slate-400'
            }`}
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <span className={`px-1 text-xs font-mono font-bold ${problem.ratingValue > 0 ? 'text-indigo-600' : problem.ratingValue < 0 ? 'text-rose-600' : 'text-slate-500'}`}>
            {problem.ratingValue > 0 ? `+${problem.ratingValue}` : problem.ratingValue}
          </span>
          <button
            title="არ მოგეწონა ამოცანა?"
            onClick={(e) => {
              e.stopPropagation();
              onVote(problem.id, 'down');
            }}
            className={`rounded-md p-1 transition-all ${
              hasDownvoted ? 'bg-rose-100 text-rose-700' : 'hover:bg-slate-100 hover:text-rose-600 text-slate-400'
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Solutions / Comments Counts & Author */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" title="ამოხსნები">
            <CheckCircle className="h-4 w-4 text-emerald-500" />
            <span className="font-semibold text-slate-800">{problem.solutionsCount}</span>
            <span className="text-[10px] text-slate-400">ხსნა</span>
          </div>

          <div className="flex items-center gap-1" title="კომენტარები">
            <MessageSquare className="h-4 w-4 text-slate-400 font-bold" />
            <span className="font-semibold text-slate-800">{problem.commentsCount}</span>
            <span className="text-[10px] text-slate-400">კომ</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewAuthor?.(problem.author);
            }}
            className="text-right border-l border-slate-200 pl-3 block group/author hover:text-indigo-650 cursor-pointer focus:outline-hidden text-left"
            title={`ავტორის პროფილი: ${problem.author}`}
          >
            <p className="font-bold text-slate-705 group-hover/author:text-indigo-600 max-w-[80px] truncate transition-colors">
              {problem.author}
            </p>
            <p className="text-[9px] text-slate-400 flex items-center justify-end gap-0.5 mt-0.5 font-medium">
              <Calendar className="h-2.5 w-2.5" />
              {formatDate(problem.createdAt)}
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
