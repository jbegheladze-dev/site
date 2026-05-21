export interface User {
  id: string;
  username: string;
  email: string;
  registeredAt: string;
  reputation: number;
}

export type MathCategory = 'ალგებრა' | 'გეომეტრია' | 'რიცხვთა თეორია' | 'კომბინატორიკა' | 'ანალიზი';
export type DifficultyLevel = 'მარტივი' | 'საშუალო' | 'რთული' | 'ოლიმპიური';

export interface Comment {
  id: string;
  problemId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface Solution {
  id: string;
  problemId: string;
  author: string;
  content: string; // The mathematical proof/steps
  explanation: string; // Brief description
  createdAt: string;
  ratingValue: number; // Sum of upvotes/downvotes
  votedUsers: Record<string, 'up' | 'down'>; // userId -> vote status
}

export interface Problem {
  id: string;
  title: string;
  statement: string; // Problem description
  category: MathCategory;
  difficulty: DifficultyLevel;
  author: string;
  createdAt: string;
  ratingValue: number; // Score
  votedUsers: Record<string, 'up' | 'down'>; // username -> vote
  solutionsCount: number;
  commentsCount: number;
}
