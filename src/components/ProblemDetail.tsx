import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle2, MessageSquare, Plus, ChevronUp, ChevronDown, Award, Calendar, HelpCircle } from 'lucide-react';
import { Problem, Solution, Comment, User } from '../types';
import { formatMathText } from './ProblemCard';

interface ProblemDetailProps {
  problem: Problem;
  solutions: Solution[];
  comments: Comment[];
  currentUser: User | null;
  onBack: () => void;
  onVoteProblem: (problemId: string, direction: 'up' | 'down') => void;
  onVoteSolution: (solutionId: string, direction: 'up' | 'down') => void;
  onAddSolution: (content: string, explanation: string) => void;
  onAddComment: (content: string) => void;
  onOpenAuth: () => void;
  onViewAuthor?: (author: string) => void;
}

export default function ProblemDetail({
  problem,
  solutions,
  comments,
  currentUser,
  onBack,
  onVoteProblem,
  onVoteSolution,
  onAddSolution,
  onAddComment,
  onOpenAuth,
  onViewAuthor,
}: ProblemDetailProps) {
  const [newSolutionContent, setNewSolutionContent] = useState('');
  const [newSolutionExplanation, setNewSolutionExplanation] = useState('');
  const [solutionError, setSolutionError] = useState('');

  const [newCommentContent, setNewCommentContent] = useState('');
  const [commentError, setCommentError] = useState('');

  const [showSolutionForm, setShowSolutionForm] = useState(false);

  // Form handlers
  const handleSolutionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!newSolutionContent.trim()) {
      setSolutionError('გთხოვთ ჩაწეროთ ამონახსნის ნაბიჯები და ფორმულები');
      return;
    }
    onAddSolution(newSolutionContent, newSolutionExplanation);
    setNewSolutionContent('');
    setNewSolutionExplanation('');
    setSolutionError('');
    setShowSolutionForm(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!newCommentContent.trim()) {
      setCommentError('გთხოვთ ჩაწეროთ კომენტარის შინაარსი');
      return;
    }
    onAddComment(newCommentContent);
    setNewCommentContent('');
    setCommentError('');
  };

  // Safe dates helper
  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('ka-GE', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoStr;
    }
  };

  const hasUpvotedProb = currentUser ? problem.votedUsers[currentUser.username] === 'up' : false;
  const hasDownvotedProb = currentUser ? problem.votedUsers[currentUser.username] === 'down' : false;

  return (
    <div id="problem-detail-view" className="space-y-6">
      {/* Back Button and Navigation Navigation Header */}
      <button
        id="detail-back-btn"
        onClick={onBack}
        className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 cursor-pointer transition-colors"
      >
        <ArrowLeft className="h-4 w-4 text-slate-500 group-hover:translate-x-[-2px] transition-transform" />
        მთავარ გვერდზე დაბრუნება
      </button>

      {/* Main Single Layout: Problem content */}
      <div id="detail-problem-card" className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs">
        {/* Core Info Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-0.5 text-xs font-semibold text-indigo-700">
              {problem.category}
            </span>
            <span className="rounded-sm bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-700">
              სირთულე: {problem.difficulty}
            </span>
          </div>

          <p className="text-xs text-slate-400 font-mono">
            ატვირთულია: {formatDate(problem.createdAt)}
          </p>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {problem.title}
        </h2>

        {/* Math Statement Container */}
        <div className="rounded-xl bg-slate-50/50 border border-slate-100 p-5 md:p-6 mb-6 leading-relaxed text-slate-800 text-base md:text-lg">
          <p className="whitespace-pre-wrap">{formatMathText(problem.statement)}</p>
        </div>

        {/* Social interactions on main problem: Author and score */}
        <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onViewAuthor?.(problem.author)}
            className="flex items-center gap-2 cursor-pointer text-left focus:outline-hidden hover:text-indigo-650 transition-colors group/author"
            title={`ავტორის პროფილი: ${problem.author}`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 font-bold group-hover/author:bg-indigo-50 group-hover/author:text-indigo-750 transition-colors">
              {problem.author[0].toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-805">ავტორი: {problem.author}</p>
              <p className="text-[10px] text-slate-400 font-medium">საზოგადოების წევრი — პროფილი</p>
            </div>
          </button>

          {/* Rating Engine for problem */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500">აფასებ ამოცანას?</span>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              <button
                title="მომწონს"
                onClick={() => onVoteProblem(problem.id, 'up')}
                className={`rounded-lg p-1.5 transition-colors ${
                  hasUpvotedProb ? 'bg-indigo-600 text-white' : 'hover:bg-slate-200 text-slate-400 hover:text-indigo-600'
                }`}
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <span className={`px-2.5 font-mono font-bold text-md ${problem.ratingValue > 0 ? 'text-indigo-600' : 'text-slate-700'}`}>
                {problem.ratingValue > 0 ? `+${problem.ratingValue}` : problem.ratingValue}
              </span>
              <button
                title="არ მომწონს"
                onClick={() => onVoteProblem(problem.id, 'down')}
                className={`rounded-lg p-1.5 transition-colors ${
                  hasDownvotedProb ? 'bg-rose-600 text-white' : 'hover:bg-slate-200 text-slate-400 hover:text-rose-600'
                }`}
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid for alternative SOLUTIONS and DISCUSSION COMMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Solutions section - Takes 7 cols */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ამონახსნები ({solutions.length})
            </h3>

            <button
              id="solution-add-toggle-btn"
              onClick={() => {
                if (!currentUser) {
                  onOpenAuth();
                } else {
                  setShowSolutionForm(!showSolutionForm);
                }
              }}
              className="flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 text-xs font-bold hover:bg-emerald-100 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              ჩემი ამონახსნის დამატება
            </button>
          </div>

          {/* New Solution Submit Form */}
          {showSolutionForm && (
            <form onSubmit={handleSolutionSubmit} className="rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/20 p-5 space-y-4 animate-fadeIn">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">ახალი ამონახსნის ატვირთვა</p>
              
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  მოკლე აღწერა / შეჯამება (მაგ. რომელი თეორემით ხსნით)
                </label>
                <input
                  type="text"
                  placeholder="მაგ. დამტკიცება ინდუქციის მეთოდით..."
                  value={newSolutionExplanation}
                  onChange={(e) => setNewSolutionExplanation(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  ამონახსნის ნაბიჯები (სრულად)
                </label>
                <p className="text-[10px] text-slate-400">
                  რჩევა: მათემატიკური ფორმულები ჩავალაგოთ <code className="bg-slate-100 px-1 py-0.5 rounded">$x^2 + y^2$</code> სიმბოლოებში
                </p>
                <textarea
                  rows={6}
                  placeholder={`მაგ: დავუშვათ საწინააღმდეგო... \nმაშინ $a^2 + b^2 = c^2$...`}
                  value={newSolutionContent}
                  onChange={(e) => setNewSolutionContent(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 focus:border-indigo-500 focus:outline-hidden font-sans"
                />
              </div>

              {solutionError && <p className="text-xs text-rose-500 font-semibold">{solutionError}</p>}

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowSolutionForm(false)}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  გაუქმება
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 active:bg-emerald-700 transition-colors"
                >
                  ატვირთე ამონახსნი
                </button>
              </div>
            </form>
          )}

          {/* Solutions Feed */}
          {solutions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-400 text-sm">
              <HelpCircle className="h-8 w-8 mx-auto text-slate-300 mb-2" />
              აქ ჯერ არავის აუტვირთავს ამონახსნი. 
              იყავი პირველი და გაუზიარე სხვებს შენი იდეა!
            </div>
          ) : (
            <div className="space-y-4">
              {solutions.map((sol) => {
                const sHasUpvoted = currentUser ? sol.votedUsers[currentUser.username] === 'up' : false;
                const sHasDownvoted = currentUser ? sol.votedUsers[currentUser.username] === 'down' : false;

                return (
                  <div
                    key={sol.id}
                    id={`solution-${sol.id}`}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 transition-shadow hover:shadow-xs border-l-4 border-l-emerald-500"
                  >
                    {/* Solution Header metadata */}
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onViewAuthor?.(sol.author)}
                          className="font-bold text-slate-800 hover:text-indigo-650 flex items-center gap-1 cursor-pointer focus:outline-hidden"
                          title={`ავტორის პროფილი: ${sol.author}`}
                        >
                          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                          {sol.author}
                        </button>
                        <span className="text-slate-300">•</span>
                        <span>{formatDate(sol.createdAt)}</span>
                      </div>

                      {/* Score Badge */}
                      <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-mono font-bold text-[10px]">
                        რეიტინგი: {sol.ratingValue > 0 ? `+${sol.ratingValue}` : sol.ratingValue}
                      </div>
                    </div>

                    {/* Brief explanation introduction */}
                    {sol.explanation && (
                      <p className="text-xs font-bold text-slate-700 italic border-l-2 border-slate-300 pl-2">
                        {sol.explanation}
                      </p>
                    )}

                    {/* Body content */}
                    <div className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap font-sans bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                      {formatMathText(sol.content)}
                    </div>

                    {/* Solution specific voting rating panel */}
                    <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-400">დაეხმარა ამოხსნა სხვებს? შეაფასე:</span>
                      
                      <div className="flex items-center gap-1 bg-slate-50 rounded-lg p-0.5 border border-slate-150">
                        <button
                          title="სასარგებლოა"
                          onClick={() => onVoteSolution(sol.id, 'up')}
                          className={`rounded-md p-1 transition-colors ${
                            sHasUpvoted ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-slate-200 text-slate-400 hover:text-indigo-600'
                          }`}
                        >
                          <ChevronUp className="h-4 w-4" />
                        </button>
                        <span className="px-2 font-mono text-xs font-bold text-slate-700">
                          {sol.ratingValue}
                        </span>
                        <button
                          title="არასასარგებლოა"
                          onClick={() => onVoteSolution(sol.id, 'down')}
                          className={`rounded-md p-1 transition-colors ${
                            sHasDownvoted ? 'bg-rose-100 text-rose-700' : 'hover:bg-slate-200 text-slate-400 hover:text-rose-600'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Discussion comments column - Takes 5 cols */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
            <MessageSquare className="h-5 w-5 text-indigo-500" />
            კომენტარები ({comments.length})
          </h3>

          {/* Quick submission panel */}
          <form onSubmit={handleCommentSubmit} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
            <p className="text-xs font-semibold text-slate-700">დაწერე კომენტარი ან დასვი კითხვა:</p>
            <div className="relative">
              <textarea
                rows={2}
                placeholder={currentUser ? "გამოთქვი შენი აზრი..." : "კომენტარის დასაწერად გაიარეთ ავტორიზაცია..."}
                disabled={!currentUser}
                value={newCommentContent}
                onChange={(e) => setNewCommentContent(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-2.5 pr-10 text-xs text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-hidden disabled:bg-slate-100 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={!currentUser || !newCommentContent.trim()}
                className="absolute bottom-3 right-3 text-indigo-600 hover:text-indigo-500 disabled:text-slate-300 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            {commentError && <p className="text-[10px] text-rose-500 font-semibold">{commentError}</p>}
            
            {!currentUser && (
              <p className="text-[10px] text-slate-500">
                <button type="button" onClick={onOpenAuth} className="text-indigo-600 font-bold hover:underline">
                  ავტორიზაცია
                </button>
                {' '}კომენტარების დასამატებლად
              </p>
            )}
          </form>

          {/* Comments Feed list */}
          <div className="space-y-3">
            {comments.length === 0 ? (
              <p className="text-center text-slate-400 text-xs py-4 bg-white rounded-xl border border-slate-100 font-medium">
                დისკუსია ჯერ არ დაწყებულა.
              </p>
            ) : (
              comments.map((comm) => (
                <div key={comm.id} className="rounded-xl border border-slate-150 bg-white p-3.5 space-y-1.5 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <button
                      onClick={() => onViewAuthor?.(comm.author)}
                      className="font-bold text-slate-700 hover:text-indigo-650 flex items-center gap-1 cursor-pointer focus:outline-hidden"
                      title={`ავტორის პროფილი: ${comm.author}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
                      {comm.author}
                    </button>
                    <span>{formatDate(comm.createdAt)}</span>
                  </div>
                  <p className="text-slate-800 text-xs sm:text-sm font-sans tracking-tight">
                    {comm.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
