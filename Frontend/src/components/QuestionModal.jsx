import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

export default function QuestionModal({ isOpen, onClose, onSave, questionToEdit }) {
  const [formData, setFormData] = useState({
    questionTitle: '',
    option_1: '',
    option_2: '',
    option_3: '',
    option_4: '',
    answer: '',
    difficulty_level: 'Easy',
    category: 'Java',
  });

  useEffect(() => {
    if (questionToEdit) {
      setFormData({
        questionTitle: questionToEdit.questionTitle || '',
        option_1: questionToEdit.option_1 || '',
        option_2: questionToEdit.option_2 || '',
        option_3: questionToEdit.option_3 || '',
        option_4: questionToEdit.option_4 || '',
        answer: questionToEdit.answer || '',
        difficulty_level: questionToEdit.difficulty_level || 'Easy',
        category: questionToEdit.category || 'Java',
      });
    } else {
      setFormData({
        questionTitle: '',
        option_1: '',
        option_2: '',
        option_3: '',
        option_4: '',
        answer: '',
        difficulty_level: 'Easy',
        category: 'Java',
      });
    }
  }, [questionToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.questionTitle.trim()) {
      alert('Please enter question title');
      return;
    }
    if (!formData.option_1 || !formData.option_2 || !formData.option_3 || !formData.option_4) {
      alert('Please fill in all 4 options');
      return;
    }
    if (!formData.answer.trim()) {
      alert('Please select or specify the correct answer');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-scaleUp">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">
            {questionToEdit ? 'Edit Question' : 'Add New Question'}
          </h2>
          <button className="btn-icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-300">Question Title</label>
            <textarea
              className="input-field min-h-[90px]"
              placeholder="e.g. Which keyword is used to prevent method overriding in Java?"
              value={formData.questionTitle}
              onChange={(e) => setFormData({ ...formData, questionTitle: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300">Category</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Java, Python, SpringBoot"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300">Difficulty Level</label>
              <select
                className="input-field"
                value={formData.difficulty_level}
                onChange={(e) => setFormData({ ...formData, difficulty_level: e.target.value })}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-indigo-300">
              Answer Options (Provide 4 Options):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Option 1"
                  value={formData.option_1}
                  onChange={(e) => setFormData({ ...formData, option_1: e.target.value })}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Option 2"
                  value={formData.option_2}
                  onChange={(e) => setFormData({ ...formData, option_2: e.target.value })}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Option 3"
                  value={formData.option_3}
                  onChange={(e) => setFormData({ ...formData, option_3: e.target.value })}
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Option 4"
                  value={formData.option_4}
                  onChange={(e) => setFormData({ ...formData, option_4: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-300">
              Select Correct Answer
            </label>
            <div className="flex flex-wrap gap-2 pb-1">
              {[formData.option_1, formData.option_2, formData.option_3, formData.option_4]
                .filter(Boolean)
                .map((opt, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setFormData({ ...formData, answer: opt })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      formData.answer === opt
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {formData.answer === opt && <Check className="w-3.5 h-3.5" />}
                    <span>{opt}</span>
                  </button>
                ))}
            </div>
            <input
              type="text"
              className="input-field"
              placeholder="Or type the exact correct option text"
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {questionToEdit ? 'Update Question' : 'Save Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
