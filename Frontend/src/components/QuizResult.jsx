import React from 'react';
import { Trophy, RotateCcw, Home } from 'lucide-react';

export default function QuizResult({ score, total, quizTitle, onRestart, onGoHome }) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let grade = 'Needs Practice';
  let badgeStyle = 'bg-red-500/15 text-red-400 border-red-500/30';
  let message = 'Keep studying and try again!';

  if (percentage >= 90) {
    grade = 'Outstanding! 🌟';
    badgeStyle = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    message = 'Perfect mastery of the material! Excellent work!';
  } else if (percentage >= 75) {
    grade = 'Great Job! 👏';
    badgeStyle = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    message = 'You have a solid understanding of these concepts.';
  } else if (percentage >= 50) {
    grade = 'Passed 👍';
    badgeStyle = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    message = 'Good effort! Review the tricky areas to boost your score.';
  }

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="glass-panel p-8 sm:p-10 space-y-6 relative overflow-hidden">
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-500/30 animate-bounce">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${badgeStyle}`}>
            {grade}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {quizTitle || 'Quiz Completed'}
          </h2>
          <p className="text-gray-300 text-sm">{message}</p>
        </div>

        {/* Score Display Card */}
        <div className="grid grid-cols-2 gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
          <div>
            <div className="text-4xl font-extrabold text-indigo-400">
              {score} / {total}
            </div>
            <div className="text-xs font-semibold text-gray-400 mt-1 uppercase tracking-wider">
              Correct Answers
            </div>
          </div>

          <div className="border-l border-white/10">
            <div className={`text-4xl font-extrabold ${percentage >= 60 ? 'text-emerald-400' : 'text-red-400'}`}>
              {percentage}%
            </div>
            <div className="text-xs font-semibold text-gray-400 mt-1 uppercase tracking-wider">
              Accuracy Score
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button className="btn-secondary" onClick={onRestart}>
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>
          <button className="btn-primary" onClick={onGoHome}>
            <Home className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
