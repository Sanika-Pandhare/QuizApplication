import React, { useState, useEffect } from 'react';
import { quizApi } from '../services/api';
import QuizResult from './QuizResult';
import { ArrowLeft, ArrowRight, CheckCircle, Send, AlertCircle } from 'lucide-react';

export default function QuizPlayer({ quiz, onExit, showToast }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function loadQuiz() {
      if (!quiz || !quiz.id) return;
      setLoading(true);
      try {
        const data = await quizApi.getQuizQuestions(quiz.id);
        if (Array.isArray(data)) {
          setQuestions(data);
        } else {
          setQuestions([]);
        }
      } catch (err) {
        showToast(err.message || 'Failed to load quiz questions', 'error');
      } finally {
        setLoading(false);
      }
    }
    loadQuiz();
  }, [quiz]);

  const handleSelectOption = (questionId, optionText) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionText,
    }));
  };

  const handleSubmitQuiz = async () => {
    const answeredCount = Object.keys(selectedAnswers).length;
    if (answeredCount < questions.length) {
      const confirmSubmit = window.confirm(
        `You have answered ${answeredCount} out of ${questions.length} questions. Are you sure you want to submit?`
      );
      if (!confirmSubmit) return;
    }

    setSubmitting(true);
    try {
      const payload = questions.map((q) => ({
        id: q.id,
        response: selectedAnswers[q.id] || '',
      }));

      const score = await quizApi.submitQuiz(quiz.id, payload);
      setResult({
        score: typeof score === 'number' ? score : parseInt(score) || 0,
        total: questions.length,
      });
      showToast('Quiz submitted successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to submit quiz', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setResult(null);
  };

  if (loading) {
    return (
      <div className="glass-card text-center py-20 px-6 space-y-3">
        <div className="text-xl font-bold text-white animate-pulse">
          Loading quiz questions...
        </div>
      </div>
    );
  }

  if (result !== null) {
    return (
      <QuizResult
        score={result.score}
        total={result.total}
        quizTitle={quiz?.title}
        onRestart={handleRestart}
        onGoHome={onExit}
      />
    );
  }

  if (questions.length === 0) {
    return (
      <div className="glass-card text-center py-16 px-6 space-y-4">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto" />
        <h3 className="text-xl font-bold text-white">No Questions Found</h3>
        <p className="text-gray-400 text-sm max-w-md mx-auto">
          This quiz doesn't contain any questions or the questions were removed.
        </p>
        <button className="btn-secondary text-sm mt-2" onClick={onExit}>
          Back to Quizzes
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const totalQ = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQ) * 100);

  const options = [
    { label: 'A', text: currentQ.option_1 },
    { label: 'B', text: currentQ.option_2 },
    { label: 'C', text: currentQ.option_3 },
    { label: 'D', text: currentQ.option_4 },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <button className="btn-secondary text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2" onClick={onExit}>
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Quiz</span>
        </button>

        <div className="text-center">
          <h2 className="text-base sm:text-lg font-bold text-white truncate max-w-[200px] sm:max-w-xs">{quiz.title}</h2>
          <span className="text-xs text-gray-400">
            Question {currentIndex + 1} of {totalQ}
          </span>
        </div>

        <div className="text-xs sm:text-sm font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-xl border border-indigo-500/20">
          {answeredCount}/{totalQ} Answered
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div>
          <span className="badge-category mb-3">
            Question {currentIndex + 1}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
            {currentQ.questionTitle}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {options.map((opt) => {
            const isSelected = selectedAnswers[currentQ.id] === opt.text;
            return (
              <div
                key={opt.label}
                onClick={() => handleSelectOption(currentQ.id, opt.text)}
                className={`p-4 rounded-xl cursor-pointer flex items-center gap-4 transition-all duration-150 border ${
                  isSelected
                    ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                    isSelected
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30'
                      : 'bg-white/10 text-gray-300'
                  }`}
                >
                  {opt.label}
                </div>
                <div className={`flex-1 text-sm sm:text-base ${isSelected ? 'font-semibold text-white' : ''}`}>
                  {opt.text}
                </div>
                {isSelected && <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls & Jump Pills */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          className="btn-secondary text-sm w-full sm:w-auto"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Jump pills */}
        <div className="flex gap-1.5 flex-wrap justify-center">
          {questions.map((q, idx) => {
            const isAnswered = Boolean(selectedAnswers[q.id]);
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id || idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all border ${
                  isCurrent
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/30 scale-110'
                    : isAnswered
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {currentIndex === totalQ - 1 ? (
          <button
            className="btn-success text-sm w-full sm:w-auto"
            onClick={handleSubmitQuiz}
            disabled={submitting}
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Submitting...' : 'Submit Quiz'}</span>
          </button>
        ) : (
          <button
            className="btn-primary text-sm w-full sm:w-auto"
            onClick={() => setCurrentIndex((prev) => Math.min(totalQ - 1, prev + 1))}
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
