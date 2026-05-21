import React, { useState } from 'react';
import { X, Check, HelpCircle, AlertOctagon } from 'lucide-react';
import { MathCategory, DifficultyLevel } from '../types';

interface UploadProblemModalProps {
  onClose: () => void;
  onUpload: (title: string, statement: string, category: MathCategory, difficulty: DifficultyLevel) => void;
}

export default function UploadProblemModal({ onClose, onUpload }: UploadProblemModalProps) {
  const [title, setTitle] = useState('');
  const [statement, setStatement] = useState('');
  const [category, setCategory] = useState<MathCategory>('ალგებრა');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('საშუალო');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !statement.trim()) {
      setError('გთხოვთ შეავსოთ სათაურის და პირობის ველები');
      return;
    }
    onUpload(title.trim(), statement.trim(), category, difficulty);
    onClose();
  };

  const categories: MathCategory[] = ['ალგებრა', 'გეომეტრია', 'რიცხვთა თეორია', 'კომბინატორიკა', 'ანალიზი'];
  const difficulties: DifficultyLevel[] = ['მარტივი', 'საშუალო', 'რთული', 'ოლიმპიური'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Content Form box */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 animate-scaleUp">
        
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-slate-150 px-6 py-4 bg-slate-50/50">
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              ახალი მათემატიკური ამოცანის განთავსება
            </h2>
            <p className="text-[10px] text-slate-500 font-sans tracking-tight">გაუზიარე შენი ამოცანა სხვებს და მიიღე რეიტინგი</p>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Title input */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">ამოცანის სათაური</label>
            <input
              type="text"
              placeholder="მაგ: ფერმას მცირე თეორემა"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
              maxLength={70}
            />
          </div>

          {/* Select Category and Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">კატეგორია</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MathCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">სირთულე</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
              >
                {difficulties.map((diff) => (
                  <option key={diff} value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Problem Statement text box */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">ამოცანის პირობა და ტექსტი</label>
            <textarea
              rows={5}
              placeholder={`მაგ: დაამტკიცეთ, რომ $a^2 + b^2 = c^2$, როდესაც... \nდაამტკიცეთ, რომ...`}
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {/* Guidelines on math symbols */}
          <div className="rounded-xl bg-indigo-50/50 border border-indigo-100 p-3 flex gap-2.5 text-xs text-indigo-800">
            <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">როგორ ჩავწეროთ მათემატიკური ფორმულები?</p>
              <p className="mt-0.5 leading-relaxed text-slate-600">
                ფორმულები, ცვლადები ან განტოლებები ჩასვით <code className="bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded font-mono font-bold">$</code> ნიშნებში. 
                მაგალითად: <code className="bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded font-mono font-bold">$p^2 - 1$</code> ან <code className="bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded font-mono font-bold">{"$x > 0$"}</code>. 
                ეს მათ ლამაზ მათემატიკურ ფორმატს მისცემს.
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold">
              <AlertOctagon className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}

          {/* Command controls */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-150">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors"
            >
              გაუქმება
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
            >
              გამოქვეყნება
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
