import React, { useState, useEffect } from 'react';
import { quizApi } from '../services/api';
import { Play, Layers, Sparkles, RefreshCw, BookOpen, Clock } from 'lucide-react';

export default function QuizList({ onSelectQuiz, onGoToCreate, showToast }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQuizzes = async () => {
    setLoading(true);
    try {
      const data = await quizApi.getAllQuizzes();
      setQuizzes(Array.isArray(data) ? data : []);
    } catch (err) {
      showToast('Failed to load quizzes. Ensure backend is running.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Available Quizzes
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Choose a quiz to test your knowledge or generate a new customized quiz.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary text-sm" onClick={fetchQuizzes}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button className="btn-primary text-sm" onClick={onGoToCreate}>
            <Sparkles className="w-4 h-4" />
            <span>Create New Quiz</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400 font-semibold text-lg animate-pulse">
          Loading quizzes...
        </div>
      ) : quizzes.length === 0 ? (
        <div className="glass-card text-center py-16 px-6 space-y-4">
          <BookOpen className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Quizzes Available Yet</h3>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Generate your first quiz by selecting a question category and question count.
          </p>
          <button className="btn-primary text-sm mt-2" onClick={onGoToCreate}>
            <Sparkles className="w-4 h-4" />
            <span>Generate Quiz Now</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => {
            const questionCount = quiz.questions ? quiz.questions.length : 0;
            return (
              <div
                key={quiz.id}
                className="glass-card p-6 flex flex-col justify-between gap-5 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                      Quiz #{quiz.id}
                    </span>
                    <span className="badge-category">
                      <Layers className="w-3 h-3" />
                      {questionCount} {questionCount === 1 ? 'Question' : 'Questions'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {quiz.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>~{Math.max(1, Math.round(questionCount * 1.5))} mins estimated</span>
                  </div>
                </div>

                <button
                  className="btn-primary w-full text-sm"
                  onClick={() => onSelectQuiz(quiz)}
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Quiz</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
