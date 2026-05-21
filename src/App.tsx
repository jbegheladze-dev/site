import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Filter,
  Users,
  Award,
  TrendingUp,
  Calendar,
  MessageSquare,
  Sparkles,
  Info,
  CheckCircle2,
  ExternalLink,
  PlusCircle,
  Hash,
  Activity,
  ChevronRight,
  User as UserIcon
} from 'lucide-react';

import { User, Problem, Solution, Comment, MathCategory, DifficultyLevel } from './types';
import { INITIAL_PROBLEMS, INITIAL_SOLUTIONS, INITIAL_COMMENTS } from './mockData';
import Navbar from './components/Navbar';
import ProblemCard from './components/ProblemCard';
import ProblemDetail from './components/ProblemDetail';
import RegisterModal from './components/RegisterModal';
import UploadProblemModal from './components/UploadProblemModal';
import UserProfile from './components/UserProfile';

// Setup default pre-baked user profiles with varying reputation stats
const INITIAL_USERS: User[] = [
  { id: 'user-0', username: 'სტუმარი', email: 'guest@portal.ge', registeredAt: '2026-05-01T00:00:00Z', reputation: 0 },
  { id: 'user-1', username: 'პროფესორი_არჩილი', email: 'archil@math.edu.ge', registeredAt: '2026-05-02T10:00:00Z', reputation: 124 },
  { id: 'user-2', username: 'ირაკლი_კობახიძე', email: 'irakli@math.ge', registeredAt: '2026-05-03T11:00:00Z', reputation: 85 },
  { id: 'user-3', username: 'ნინო_გეომეტრი', email: 'nino@geometry.ge', registeredAt: '2026-05-05T09:00:00Z', reputation: 64 },
  { id: 'user-4', username: 'ანი_კომბინატორიკა', email: 'ani@combinatorics.ge', registeredAt: '2026-05-06T15:30:00Z', reputation: 56 },
  { id: 'user-5', username: 'გიორგი_99', email: 'giorgi99@gmail.com', registeredAt: '2026-05-08T18:20:00Z', reputation: 42 },
  { id: 'user-6', username: 'მათემატიკა_10', email: 'math10@gmail.com', registeredAt: '2026-05-09T20:10:00Z', reputation: 35 },
  { id: 'user-7', username: 'ნიკა_ნ', email: 'nika_n@hotmail.com', registeredAt: '2026-05-10T11:15:00Z', reputation: 28 },
  { id: 'user-8', username: 'თეო_მათ', email: 'teo_math@gmail.com', registeredAt: '2026-05-11T12:00:00Z', reputation: 18 },
  { id: 'user-9', username: 'ანალიტიკოსი_24', email: 'analyt@gmail.com', registeredAt: '2026-05-12T14:40:00Z', reputation: 48 }
];

export default function App() {
  // ----------------------------------------------------
  // Persistent State Loaders
  // ----------------------------------------------------
  const [problems, setProblems] = useState<Problem[]>(() => {
    const saved = localStorage.getItem('math_portal_problems');
    return saved ? JSON.parse(saved) : INITIAL_PROBLEMS;
  });

  const [solutions, setSolutions] = useState<Record<string, Solution[]>>(() => {
    const saved = localStorage.getItem('math_portal_solutions');
    return saved ? JSON.parse(saved) : INITIAL_SOLUTIONS;
  });

  const [comments, setComments] = useState<Record<string, Comment[]>>(() => {
    const saved = localStorage.getItem('math_portal_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('math_portal_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('math_portal_current_user');
    // Start by default as a guest or first expert profile of the pool (makes testing convenient)
    if (saved) {
      return JSON.parse(saved);
    }
    // Pre-populate with 'პროფესორი_არჩილი' as active, but enable toggling
    const defaultUser = INITIAL_USERS.find(u => u.username === 'პროფესორი_არჩილი');
    return defaultUser || null;
  });

  // ----------------------------------------------------
  // Sync to LocalStorage whenever items modify
  // ----------------------------------------------------
  useEffect(() => {
    localStorage.setItem('math_portal_problems', JSON.stringify(problems));
  }, [problems]);

  useEffect(() => {
    localStorage.setItem('math_portal_solutions', JSON.stringify(solutions));
  }, [solutions]);

  useEffect(() => {
    localStorage.setItem('math_portal_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('math_portal_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('math_portal_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  // ----------------------------------------------------
  // View states
  // ----------------------------------------------------
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [selectedProfileUsername, setSelectedProfileUsername] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<MathCategory | 'ყველა'>('ყველა');
  const [activeDifficulty, setActiveDifficulty] = useState<DifficultyLevel | 'ყველა'>('ყველა');
  const [sortBy, setSortBy] = useState<'popular' | 'newest' | 'discussed'>('popular');

  // Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Math Quotes banner state
  const mathQuotes = [
    { quote: "მათემატიკა მეცნიერებათა დედოფალია, ხოლო არითმეტიკა მათემატიკის დედოფალი.", author: "კარლ ფრიდრიხ გაუსი" },
    { quote: "ბუნების დიდი წიგნი დაწერილია მათემატიკურ სიმბოლოებზე.", author: "გალილეო გალილეი" },
    { quote: "მათემატიკაში საქმე ეხება არა მარტო სიმართლეს, არამედ უმაღლეს სილამაზეს - ცივ და მკაცრ სილამაზეს.", author: "ბერტრან რასელი" },
    { quote: "სუფთა მათემატიკა არის თავისებური პოეზია ლოგიკური იდეებისა.", author: "ალბერტ აინშტაინი" }
  ];
  const [quoteIndex] = useState(() => Math.floor(Math.random() * mathQuotes.length));

  // ----------------------------------------------------
  // Callbacks for Business Logic
  // ----------------------------------------------------

  // Register a new user
  const handleRegisterUser = (username: string, email: string) => {
    const newUser: User = {
      id: 'user-' + Date.now(),
      username,
      email,
      registeredAt: new Date().toISOString(),
      reputation: 10 // bonus for registering!
    };
    setRegisteredUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  // Login via Username lookup
  const handleLoginUser = (username: string): boolean => {
    const user = registeredUsers.find(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    );
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  // Logout current user
  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Explicit user switching (ideal for local platform review)
  const handleSwitchUser = (userId: string) => {
    const user = registeredUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
    }
  };

  // Add new problem (task)
  const handleUploadProblem = (
    title: string,
    statement: string,
    category: MathCategory,
    difficulty: DifficultyLevel
  ) => {
    if (!currentUser) return;

    const newProblem: Problem = {
      id: 'prob-' + Date.now(),
      title,
      statement,
      category,
      difficulty,
      author: currentUser.username,
      createdAt: new Date().toISOString(),
      ratingValue: 1, // Pre-liked by creator
      votedUsers: { [currentUser.username]: 'up' },
      solutionsCount: 0,
      commentsCount: 0
    };

    setProblems(prev => [newProblem, ...prev]);

    // Give reputation reward (+15 for contributing a high quality problem statement)
    adjustUserReputation(currentUser.username, 15);
  };

  // Helper code to award reputation to any user
  const adjustUserReputation = (username: string, amount: number) => {
    setRegisteredUsers(prev =>
      prev.map(u => {
        if (u.username === username) {
          const updatedRep = Math.max(0, u.reputation + amount);
          // If this is also our active session user, sync instantly
          if (currentUser && currentUser.username === username) {
            setTimeout(() => {
              setCurrentUser(curr => curr ? { ...curr, reputation: updatedRep } : null);
            }, 0);
          }
          return { ...u, reputation: updatedRep };
        }
        return u;
      })
    );
  };

  // Vote on main problem statement
  const handleVoteProblem = (problemId: string, direction: 'up' | 'down') => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }

    setProblems(prev =>
      prev.map(p => {
        if (p.id !== problemId) return p;

        const currentVote = p.votedUsers[currentUser.username];
        const newVotedUsers = { ...p.votedUsers };
        let scoreDiff = 0;
        let repReward = 0;

        if (currentVote === direction) {
          // Double click removes the vote
          delete newVotedUsers[currentUser.username];
          scoreDiff = direction === 'up' ? -1 : 1;
          repReward = direction === 'up' ? -2 : 2; // refund reward
        } else {
          // Brand new vote or alternate vote
          if (currentVote) {
            // Switched from opposite
            scoreDiff = direction === 'up' ? 2 : -2;
            repReward = direction === 'up' ? 4 : -4;
          } else {
            // First time voting
            scoreDiff = direction === 'up' ? 1 : -1;
            repReward = direction === 'up' ? 2 : -2;
          }
          newVotedUsers[currentUser.username] = direction;
        }

        // Adjust problem author reputation based on community signal
        if (p.author !== currentUser.username) {
          adjustUserReputation(p.author, repReward);
        }

        return {
          ...p,
          ratingValue: p.ratingValue + scoreDiff,
          votedUsers: newVotedUsers
        };
      })
    );
  };

  // Vote on specific alternative solution
  const handleVoteSolution = (solutionId: string, direction: 'up' | 'down') => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }

    if (!selectedProblemId) return;

    setSolutions(prev => {
      const probSols = prev[selectedProblemId] || [];
      const updatedSols = probSols.map(sol => {
        if (sol.id !== solutionId) return sol;

        const currentVote = sol.votedUsers[currentUser.username];
        const newVotedUsers = { ...sol.votedUsers };
        let scoreDiff = 0;
        let repReward = 0;

        if (currentVote === direction) {
          // Undo vote
          delete newVotedUsers[currentUser.username];
          scoreDiff = direction === 'up' ? -1 : 1;
          repReward = direction === 'up' ? -4 : 4;
        } else {
          if (currentVote) {
            // Switch direction
            scoreDiff = direction === 'up' ? 2 : -2;
            repReward = direction === 'up' ? 8 : -8;
          } else {
            // Brand new
            scoreDiff = direction === 'up' ? 1 : -1;
            repReward = direction === 'up' ? 4 : -4;
          }
          newVotedUsers[currentUser.username] = direction;
        }

        // Adjust author reputation of the solution (+4 per upvote)
        if (sol.author !== currentUser.username) {
          adjustUserReputation(sol.author, repReward);
        }

        return {
          ...sol,
          ratingValue: sol.ratingValue + scoreDiff,
          votedUsers: newVotedUsers
        };
      });

      return {
        ...prev,
        [selectedProblemId]: updatedSols
      };
    });
  };

  // Add alternative written solution to the active math problem
  const handleAddSolution = (content: string, explanation: string) => {
    if (!currentUser || !selectedProblemId) return;

    const newSolution: Solution = {
      id: 'sol-' + Date.now(),
      problemId: selectedProblemId,
      author: currentUser.username,
      content,
      explanation,
      createdAt: new Date().toISOString(),
      ratingValue: 1, // starts with 1
      votedUsers: { [currentUser.username]: 'up' }
    };

    setSolutions(prev => ({
      ...prev,
      [selectedProblemId]: [...(prev[selectedProblemId] || []), newSolution]
    }));

    // Update solutions count in problems feed list
    setProblems(prev =>
      prev.map(p => {
        if (p.id === selectedProblemId) {
          return { ...p, solutionsCount: p.solutionsCount + 1 };
        }
        return p;
      })
    );

    // Award significant reputation to solution creator (+25 for writing alternative logic)
    adjustUserReputation(currentUser.username, 25);
  };

  // Add comment discussion item
  const handleAddComment = (content: string) => {
    if (!currentUser || !selectedProblemId) return;

    const newComment: Comment = {
      id: 'comm-' + Date.now(),
      problemId: selectedProblemId,
      author: currentUser.username,
      content,
      createdAt: new Date().toISOString()
    };

    setComments(prev => ({
      ...prev,
      [selectedProblemId]: [...(prev[selectedProblemId] || []), newComment]
    }));

    // Increment overall counts tracker
    setProblems(prev =>
      prev.map(p => {
        if (p.id === selectedProblemId) {
          return { ...p, commentsCount: p.commentsCount + 1 };
        }
        return p;
      })
    );

    // Minor reputation contribution reward (+2)
    adjustUserReputation(currentUser.username, 2);
  };

  // ----------------------------------------------------
  // Calculated Filterings and Rankings
  // ----------------------------------------------------

  // Leaderboard of top registered users
  const leaderboard = [...registeredUsers]
    .filter(u => u.username !== 'სტუმარი')
    .sort((a, b) => b.reputation - a.reputation)
    .slice(0, 5);

  const selectedProblem = problems.find(p => p.id === selectedProblemId);
  const activeSolutions = selectedProblemId ? (solutions[selectedProblemId] || []) : [];
  const activeComments = selectedProblemId ? (comments[selectedProblemId] || []) : [];

  // Filter and Search mechanism
  const processedProblems = problems
    .filter((prob) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = prob.title.toLowerCase().includes(query);
        const matchesStatement = prob.statement.toLowerCase().includes(query);
        const matchesAuthor = prob.author.toLowerCase().includes(query);
        const matchesCategory = prob.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesStatement && !matchesAuthor && !matchesCategory) {
          return false;
        }
      }

      // 2. Category Filter
      if (activeCategory !== 'ყველა' && prob.category !== activeCategory) {
        return false;
      }

      // 3. Difficulty Filter
      if (activeDifficulty !== 'ყველა' && prob.difficulty !== activeDifficulty) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'discussed') {
        return b.commentsCount - a.commentsCount;
      }
      // default: popular/score rating
      return b.ratingValue - a.ratingValue;
    });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 font-sans">
      
      {/* Dynamic Header Navbar with account switcher option included */}
      <Navbar
        currentUser={currentUser}
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          setSelectedProblemId(null); // Return to list view on typing search
          setSelectedProfileUsername(null); // Clear active profile view too
        }}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onOpenUpload={() => setIsUploadOpen(true)}
        registeredUsers={registeredUsers}
        onSwitchUser={handleSwitchUser}
        onViewProfile={(username) => setSelectedProfileUsername(username)}
        onGoHome={() => {
          setSelectedProfileUsername(null);
          setSelectedProblemId(null);
          setSearchQuery('');
        }}
      />

      {/* Guest warning banner to help users play with profiles inside AI Studio preview */}
      {currentUser && currentUser.username === 'სტუმარი' && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-xs py-2 text-center font-medium px-4 flex items-center justify-center gap-2">
          <Info className="h-4 w-4 text-amber-600 shrink-0" />
          <span>თქვენ ამჟამად ხართ სტუმრის სტატუსით. დააკლიკეთ ზედა მენიუს მომხმარებლის ღილაკს ექსპერტებს შორის სწრაფი როლების გადასართავად!</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        
        {/* If viewing user profile screen */}
        {selectedProfileUsername ? (
          <UserProfile
            username={selectedProfileUsername}
            users={registeredUsers}
            problems={problems}
            solutions={solutions}
            comments={comments}
            onBack={() => setSelectedProfileUsername(null)}
            onSelectProblem={(probId) => {
              setSelectedProblemId(probId);
              setSelectedProfileUsername(null);
            }}
            currentUser={currentUser}
          />
        ) : !selectedProblemId ? (
          <div className="space-y-6">
            
            {/* Elegant Header Banner featuring Math Quote & stats counter */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              {/* Mathematics Quote block */}
              <div className="lg:col-span-8 rounded-2xl bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 p-6 md:p-8 text-white flex flex-col justify-between shadow-xl shadow-indigo-950/20 relative overflow-hidden">
                <div className="absolute right-0 top-0 text-[180px] font-mono font-black text-white/5 pointer-events-none translate-x-12 translate-y-[-50px]">
                  ∫
                </div>
                
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    დღის მათემატიკური ინსპირაცია
                  </div>
                  
                  <blockquote className="text-base md:text-lg font-medium italic leading-relaxed text-indigo-100 max-w-2xl font-sans">
                    „{mathQuotes[quoteIndex].quote}“
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-indigo-800/60 pt-4 text-xs text-indigo-300">
                  <span className="font-semibold text-white">— {mathQuotes[quoteIndex].author}</span>
                  <span className="font-mono text-[10px] bg-indigo-500/10 px-2.5 py-1 rounded-sm uppercase tracking-widest text-indigo-300">
                    MATH PORTAL 2026
                  </span>
                </div>
              </div>

              {/* High level Statistics dashboard */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">პლატფორმის კოეფიციენტები</h4>
                  
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                        ამოცანები ატვირთული
                      </div>
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-sm text-xs">
                        {problems.length}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                        ალტერნატიული გზები
                      </div>
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-sm text-xs">
                        {Object.values(solutions).flat().length}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                        დისკუსია და კომენტარი
                      </div>
                      <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-sm text-xs">
                        {Object.values(comments).flat().length}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4">
                  <button
                    onClick={() => {
                      if (!currentUser) setIsAuthOpen(true);
                      else setIsUploadOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 border border-indigo-150 text-indigo-700 py-2.5 text-xs font-bold hover:bg-indigo-100 transition-colors"
                  >
                    <PlusCircle className="h-4 w-4" />
                    დაამატე ახალი მათემატიკური ამოცანა
                  </button>
                </div>
              </div>

            </div>

            {/* Bottom Section: Side-by-Side Filters and main task Feed Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column - Filters Panel & Contributor Leaderboard */}
              <aside className="lg:col-span-4 space-y-6">
                
                {/* Advanced Search Filter widget */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                      <Filter className="h-4 w-4 text-indigo-500" />
                      გაფილტრე ამოცანები
                    </h3>
                    {(activeCategory !== 'ყველა' || activeDifficulty !== 'ყველა' || sortBy !== 'popular') && (
                      <button
                        onClick={() => {
                          setActiveCategory('ყველა');
                          setActiveDifficulty('ყველა');
                          setSortBy('popular');
                        }}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-500 hover:underline"
                      >
                        გასუფთავება
                      </button>
                    )}
                  </div>

                  {/* Filter by Categories */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 capitalize">კატეგორია</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['ყველა', 'ალგებრა', 'გეომეტრია', 'რიცხვთა თეორია', 'კომბინატორიკა', 'ანალიზი'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat as any)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                            activeCategory === cat
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter by Difficulties */}
                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <p className="text-xs font-bold text-slate-400 capitalize">სირთულე</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['ყველა', 'მარტივი', 'საშუალო', 'რთული', 'ოლიმპიური'].map((diff) => (
                        <button
                          key={diff}
                          onClick={() => setActiveDifficulty(diff as any)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                            activeDifficulty === diff
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                          }`}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sorting triggers */}
                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <p className="text-xs font-bold text-slate-400 capitalize">სორტირების პრინციპი</p>
                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
                      <button
                        onClick={() => setSortBy('popular')}
                        className={`rounded-lg py-1.5 text-center text-[10px] font-bold transition-all cursor-pointer ${
                          sortBy === 'popular' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        რეიტინგით
                      </button>
                      <button
                        onClick={() => setSortBy('newest')}
                        className={`rounded-lg py-1.5 text-center text-[10px] font-bold transition-all cursor-pointer ${
                          sortBy === 'newest' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        უახლესი
                      </button>
                      <button
                        onClick={() => setSortBy('discussed')}
                        className={`rounded-lg py-1.5 text-center text-[10px] font-bold transition-all cursor-pointer ${
                          sortBy === 'discussed' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        განხილვადი
                      </button>
                    </div>
                  </div>

                </div>

                {/* Top Contributors/Users Leaderboard (Demonstrates the User registration and rating system outcomes) */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
                  <div className="border-b border-slate-100 pb-2 flex items-center gap-2">
                    <Award className="h-4.5 w-4.5 text-amber-500" />
                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                      ლიდერების დაფა (ცვლილებადი)
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {leaderboard.map((user, idx) => (
                      <button
                        key={user.id}
                        onClick={() => setSelectedProfileUsername(user.username)}
                        className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50/50 hover:bg-indigo-50/60 cursor-pointer text-left transition-colors font-sans focus:outline-hidden"
                        title={`მომხმარებლის პროფილი: ${user.username}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                            idx === 0 ? 'bg-amber-100 text-amber-850 border border-amber-300' :
                            idx === 1 ? 'bg-slate-200 text-slate-800' :
                            idx === 2 ? 'bg-orange-100 text-orange-800' : 'bg-slate-100 text-slate-400'
                          }`}>
                            {idx + 1}
                          </span>
                          
                          <span className="text-xs font-extrabold text-slate-800 truncate" title={user.username}>
                            {user.username}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 font-bold text-xs text-indigo-600 bg-indigo-50/90 px-2.5 py-0.5 rounded-full font-mono">
                          <span>{user.reputation}</span>
                          <span className="text-[9px] text-indigo-400">★</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <p className="text-[9px] text-slate-400 leading-relaxed text-center font-sans px-1 pt-1 border-t border-slate-50">
                    ქულებს მომხმარებლები იღებენ ამოცანების ატვირთვისთვის, ამონახსნების გაზიარებისთვის და სხვა მომხმარებლების მიერ მათი ნაწერის მოწონებისთვის.
                  </p>
                </div>

              </aside>

              {/* Right Column - Tasks/Problems feed display Grid */}
              <div className="lg:col-span-8 space-y-4">
                
                <div className="flex items-center justify-between">
                  <h3 className="text-md font-extrabold text-slate-900 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-indigo-600" />
                    ამოცანების სია
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-600">
                      {processedProblems.length}
                    </span>
                  </h3>
                  
                  <p className="text-xs text-slate-400">
                    ნაჩვენებია {activeCategory === 'ყველა' ? 'ყველა' : activeCategory} ამოცანები
                  </p>
                </div>

                {/* Problems listing grid */}
                {processedProblems.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
                    <p className="text-base font-bold">ამოცანა აღნიშნული ფილტრით ვერ მოიძებნა</p>
                    <p className="text-xs mt-1 text-slate-400">
                      სცადეთ საძიებო სიტყვის შეცვლა ან კატეგორიების ფილტრის გასუფთავება.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('ყველა');
                        setActiveDifficulty('ყველა');
                      }}
                      className="mt-4 inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 px-4 py-2 text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
                    >
                      ფილტრების გასუფთავება
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {processedProblems.map((prob) => (
                      <ProblemCard
                        key={prob.id}
                        problem={prob}
                        currentUser={currentUser}
                        onSelect={(id) => setSelectedProblemId(id)}
                        onVote={handleVoteProblem}
                        onViewAuthor={(author) => setSelectedProfileUsername(author)}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        ) : (
          /* Detailed task and comment and solution page view */
          selectedProblem ? (
            <ProblemDetail
              problem={selectedProblem}
              solutions={activeSolutions}
              comments={activeComments}
              currentUser={currentUser}
              onBack={() => setSelectedProblemId(null)}
              onVoteProblem={handleVoteProblem}
              onVoteSolution={handleVoteSolution}
              onAddSolution={handleAddSolution}
              onAddComment={handleAddComment}
              onOpenAuth={() => setIsAuthOpen(true)}
              onViewAuthor={(author) => setSelectedProfileUsername(author)}
            />
          ) : (
            <div className="text-center text-slate-500 p-8 bg-white border border-slate-200 rounded-xl">
              შეცდომა, ამოცანა ვერ მოიძებნა.
              <button
                onClick={() => setSelectedProblemId(null)}
                className="mt-4 block mx-auto text-indigo-600 font-bold underline"
              >
                უკან დაბრუნება
              </button>
            </div>
          )
        )}

      </main>

      {/* Footer footer element */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-xs text-center text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-semibold text-slate-500">მათემატიკის პორტალი — საზოგადოებრივი პლატფორმა</p>
          <p className="mt-1">პლატფორმა შექმნილია მათემატიკით დაინტერესებულ პირთა თანამშრომლობისთვის 2026</p>
        </div>
      </footer>

      {/* Auth Login and Registration popup */}
      {isAuthOpen && (
        <RegisterModal
          onClose={() => setIsAuthOpen(false)}
          onRegister={handleRegisterUser}
          onLogin={handleLoginUser}
          registeredUsers={registeredUsers}
        />
      )}

      {/* Upload Problem Modal display popup */}
      {isUploadOpen && (
        <UploadProblemModal
          onClose={() => setIsUploadOpen(false)}
          onUpload={handleUploadProblem}
        />
      )}
    </div>
  );
}
