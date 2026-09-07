import React, { useState, useEffect } from 'react';
import { questionApi, quizApi } from '../services/api';
import { HelpCircle, Layers, PlayCircle, PlusCircle, Sparkles, TrendingUp, BookOpen, ChevronRight, Tag } from 'lucide-react';

export default function Dashboard({ setActiveTab, onSelectQuiz }) {
  const [stats, setStats] = useState({
    questionsCount: 0,
    quizzesCount: 0,
    categoriesCount: 0,
    categories: [],
  });
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      setLoading(true);
      try {
        const [questionsRes, quizzesRes] = await Promise.allSettled([
          questionApi.getAllQuestions(),
          quizApi.getAllQuizzes(),
        ]);

        const questions = questionsRes.status === 'fulfilled' && Array.isArray(questionsRes.value) ? questionsRes.value : [];
        const quizzes = quizzesRes.status === 'fulfilled' && Array.isArray(quizzesRes.value) ? quizzesRes.value : [];

        const uniqueCategories = Array.from(new Set(questions.map((q) => q.category).filter(Boolean)));

        setStats({
          questionsCount: questions.length,
          quizzesCount: quizzes.length,
          categoriesCount: uniqueCategories.length,
          categories: uniqueCategories,
        });

        setRecentQuizzes(quizzes.slice(-4).reverse());
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900/80 border border-indigo-500/20 p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            ⚡ Full Stack Spring Boot + React + Tailwind
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Elevate Your Knowledge with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">QuizMaster</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Create custom quizzes, manage a robust database of questions, and evaluate your programming and tech skills seamlessly.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="btn-primary" onClick={() => setActiveTab('quizzes')}>
              <PlayCircle className="w-5 h-5" />
              <span>Explore Quizzes</span>
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('create-quiz')}>
              <Sparkles className="w-5 h-5" />
              <span>Generate New Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-card p-6 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <HelpCircle className="w-7 h-7" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">
              {loading ? '-' : stats.questionsCount}
            </div>
            <div className="text-sm font-medium text-gray-400 mt-1">Questions in Database</div>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400">
            <Layers className="w-7 h-7" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">
              {loading ? '-' : stats.quizzesCount}
            </div>
            <div className="text-sm font-medium text-gray-400 mt-1">Generated Quizzes</div>
          </div>
        </div>

        <div className="glass-card p-6 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">
              {loading ? '-' : stats.categoriesCount}
            </div>
            <div className="text-sm font-medium text-gray-400 mt-1">Active Categories</div>
          </div>
        </div>
      </div>

      {/* Categories & Recent Quizzes Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories Box */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Tag className="w-5 h-5 text-indigo-400" />
              Available Categories
            </h2>
            <button
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
              onClick={() => setActiveTab('questions')}
            >
              Manage Bank
            </button>
          </div>

          {stats.categories.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">
              No categories yet. Add questions to populate categories.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 pt-2">
              {stats.categories.map((cat) => (
                <div
                  key={cat}
                  className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-gray-200 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span>{cat}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Quiz Launch */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              Recent Quizzes
            </h2>
            <button
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 hover:underline"
              onClick={() => setActiveTab('quizzes')}
            >
              View All
            </button>
          </div>

          {recentQuizzes.length === 0 ? (
            <div className="text-center py-6 text-gray-400 space-y-3">
              <p className="text-sm">No quizzes generated yet.</p>
              <button className="btn-secondary text-xs px-4 py-2" onClick={() => setActiveTab('create-quiz')}>
                Create First Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:border-white/20 transition-all"
                >
                  <div>
                    <div className="font-semibold text-sm text-white">{quiz.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {quiz.questions ? quiz.questions.length : 0} Questions
                    </div>
                  </div>
                  <button
                    className="btn-primary text-xs px-3.5 py-1.5"
                    onClick={() => onSelectQuiz(quiz)}
                  >
                    <span>Play</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
