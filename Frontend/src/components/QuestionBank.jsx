import React, { useState, useEffect } from 'react';
import { questionApi } from '../services/api';
import QuestionModal from './QuestionModal';
import { Search, Plus, Edit2, Trash2, Filter, Layers, CheckCircle2, RefreshCw } from 'lucide-react';

export default function QuestionBank({ showToast }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [questionToEdit, setQuestionToEdit] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      let data;
      if (selectedCategory === 'ALL') {
        data = await questionApi.getAllQuestions();
      } else {
        data = await questionApi.getQuestionsByCategory(selectedCategory);
      }
      setQuestions(Array.isArray(data) ? data : []);

      if (selectedCategory === 'ALL' && Array.isArray(data)) {
        const uniqueCats = Array.from(new Set(data.map((q) => q.category).filter(Boolean)));
        setCategories(uniqueCats);
      }
    } catch (err) {
      showToast(err.message || 'Failed to fetch questions. Ensure backend is running.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [selectedCategory]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (questionToEdit) {
        await questionApi.updateQuestion(questionToEdit.id, formData);
        showToast('Question updated successfully!', 'success');
      } else {
        await questionApi.addQuestion(formData);
        showToast('Question created successfully!', 'success');
      }
      setIsModalOpen(false);
      setQuestionToEdit(null);
      fetchQuestions();
    } catch (err) {
      showToast(err.message || 'Action failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    setDeletingId(id);
    try {
      await questionApi.deleteQuestion(id);
      showToast('Question deleted successfully', 'success');
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    } catch (err) {
      showToast(err.message || 'Failed to delete question', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const titleMatch = q.questionTitle?.toLowerCase().includes(searchTerm.toLowerCase());
    const optMatch = [q.option_1, q.option_2, q.option_3, q.option_4].some(
      (opt) => opt && opt.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return titleMatch || optMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Question Bank</h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage, organize, and create questions stored in PostgreSQL database.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary text-sm" onClick={fetchQuestions}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            className="btn-primary text-sm"
            onClick={() => {
              setQuestionToEdit(null);
              setIsModalOpen(true);
            }}
          >
            <Plus className="w-4 h-4" />
            <span>Add Question</span>
          </button>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search question title or options..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              className="input-field w-auto min-w-[160px]"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="text-center py-16 text-gray-400 font-semibold text-lg animate-pulse">
          Loading questions from database...
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="glass-card text-center py-16 px-6 space-y-4">
          <Layers className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Questions Found</h3>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            {searchTerm
              ? 'Try changing your search terms or category filter.'
              : 'Add questions to the database to start generating quizzes.'}
          </p>
          <button
            className="btn-primary text-sm mt-2"
            onClick={() => {
              setQuestionToEdit(null);
              setIsModalOpen(true);
            }}
          >
            <Plus className="w-4 h-4" />
            <span>Create First Question</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q) => (
            <div
              key={q.id}
              className="glass-card p-5 sm:p-6 transition-all hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                      #{q.id}
                    </span>
                    <span className="badge-category">{q.category || 'General'}</span>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        q.difficulty_level?.toLowerCase() === 'hard'
                          ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                          : q.difficulty_level?.toLowerCase() === 'medium'
                          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                          : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {q.difficulty_level || 'Easy'}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {q.questionTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {[q.option_1, q.option_2, q.option_3, q.option_4].map((opt, oIdx) => {
                      const isCorrect = q.answer && q.answer.trim() === opt?.trim();
                      return (
                        <div
                          key={oIdx}
                          className={`p-3 rounded-xl flex items-center gap-3 text-sm transition-all ${
                            isCorrect
                              ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold'
                              : 'bg-white/5 border border-white/5 text-gray-300'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                              isCorrect
                                ? 'bg-emerald-500 text-white'
                                : 'bg-white/10 text-gray-300'
                            }`}
                          >
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    className="btn-icon"
                    title="Edit Question"
                    onClick={() => {
                      setQuestionToEdit(q);
                      setIsModalOpen(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    className="btn-icon hover:text-red-400 hover:bg-red-500/10"
                    title="Delete Question"
                    onClick={() => handleDelete(q.id)}
                    disabled={deletingId === q.id}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <QuestionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setQuestionToEdit(null);
        }}
        onSave={handleCreateOrUpdate}
        questionToEdit={questionToEdit}
      />
    </div>
  );
}
