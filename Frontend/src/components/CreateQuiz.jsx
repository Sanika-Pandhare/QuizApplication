import React, { useState, useEffect } from 'react';
import { quizApi, questionApi } from '../services/api';
import { Sparkles, Layers, CheckCircle2 } from 'lucide-react';

export default function CreateQuiz({ showToast, onQuizCreated }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [numQ, setNumQ] = useState(5);
  const [categories, setCategories] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadCategories() {
      try {
        const questions = await questionApi.getAllQuestions();
        if (Array.isArray(questions)) {
          const counts = {};
          questions.forEach((q) => {
            if (q.category) {
              counts[q.category] = (counts[q.category] || 0) + 1;
            }
          });
          setCategoryCounts(counts);
          const cats = Object.keys(counts);
          setCategories(cats);
          if (cats.length > 0 && !category) {
            setCategory(cats[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    }
    loadCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Please enter a Quiz Title', 'error');
      return;
    }
    if (!category) {
      showToast('Please select a category', 'error');
      return;
    }
    if (numQ < 1) {
      showToast('Number of questions must be at least 1', 'error');
      return;
    }

    const available = categoryCounts[category] || 0;
    if (numQ > available) {
      showToast(`Only ${available} question(s) available in "${category}". Add more questions or reduce count.`, 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await quizApi.createQuiz(category, numQ, title);
      showToast(typeof res === 'string' ? res : 'Quiz created successfully!', 'success');
      setTitle('');
      if (onQuizCreated) {
        onQuizCreated();
      }
    } catch (err) {
      showToast(err.message || 'Failed to create quiz', 'error');
    } finally {
      setLoading(false);
    }
  };

  const currentAvailable = categoryCounts[category] || 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Generate New Quiz
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Automatically compose a tailored quiz with randomized questions from your question bank.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-300">Quiz Title</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Java Core OOPs Assessment"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-300">Select Category</label>
            {categories.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categories.map((cat) => {
                  const isSelected = category === cat;
                  const count = categoryCounts[cat] || 0;
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-indigo-500/20 border-indigo-500 shadow-md shadow-indigo-500/10'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className={`font-bold text-sm ${isSelected ? 'text-indigo-300' : 'text-white'}`}>
                        {cat}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {count} {count === 1 ? 'question' : 'questions'}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                No categories found! Please add questions in the Question Bank first.
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label className="font-semibold text-gray-300">Number of Questions</label>
              <span className="text-gray-400">
                Max Available: <strong className="text-indigo-400">{currentAvailable}</strong>
              </span>
            </div>
            <input
              type="number"
              min="1"
              max={currentAvailable > 0 ? currentAvailable : 50}
              className="input-field"
              value={numQ}
              onChange={(e) => setNumQ(parseInt(e.target.value) || 1)}
              required
            />
          </div>

          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-3 text-indigo-300 text-sm">
            <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5 text-indigo-400" />
            <div>
              The backend picks <strong>{numQ}</strong> random questions from the <strong>{category || 'selected'}</strong> pool using Postgres random sampling.
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-3"
            disabled={loading || currentAvailable === 0}
          >
            <Sparkles className="w-5 h-5" />
            <span>{loading ? 'Generating Quiz...' : 'Create & Publish Quiz'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
