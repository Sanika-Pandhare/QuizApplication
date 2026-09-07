import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import QuestionBank from './components/QuestionBank';
import CreateQuiz from './components/CreateQuiz';
import QuizList from './components/QuizList';
import QuizPlayer from './components/QuizPlayer';
import Notification from './components/Notification';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  };

  const handleCloseToast = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSelectQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setActiveTab('play-quiz');
  };

  const handleExitQuiz = () => {
    setSelectedQuiz(null);
    setActiveTab('quizzes');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar
        activeTab={activeTab === 'play-quiz' ? 'quizzes' : activeTab}
        setActiveTab={(tab) => {
          setSelectedQuiz(null);
          setActiveTab(tab);
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            setActiveTab={setActiveTab}
            onSelectQuiz={handleSelectQuiz}
            showToast={showToast}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizList
            onSelectQuiz={handleSelectQuiz}
            onGoToCreate={() => setActiveTab('create-quiz')}
            showToast={showToast}
          />
        )}

        {activeTab === 'create-quiz' && (
          <CreateQuiz
            showToast={showToast}
            onQuizCreated={() => setActiveTab('quizzes')}
          />
        )}

        {activeTab === 'questions' && (
          <QuestionBank showToast={showToast} />
        )}

        {activeTab === 'play-quiz' && selectedQuiz && (
          <QuizPlayer
            quiz={selectedQuiz}
            onExit={handleExitQuiz}
            showToast={showToast}
          />
        )}
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500 mt-auto">
        <p>QuizMaster Full-Stack Platform • Spring Boot & React PostgreSQL with Tailwind CSS</p>
      </footer>

      <Notification notifications={notifications} onClose={handleCloseToast} />
    </div>
  );
}
