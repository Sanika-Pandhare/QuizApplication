// Use relative URLs so Vite proxy handles traffic directly to localhost:8081 without CORS
const BASE_URL = '';

/**
 * Helper to handle fetch responses and errors gracefully
 */
async function handleResponse(response) {
  const contentType = response.headers.get('content-type');
  let data;
  if (contentType && contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const errorMsg = typeof data === 'string' ? data : (data?.message || `HTTP error ${response.status}`);
    throw new Error(errorMsg);
  }
  return data;
}

export const questionApi = {
  // Get all questions
  getAllQuestions: async () => {
    try {
      const response = await fetch(`${BASE_URL}/question/allQuestions`);
      return await handleResponse(response);
    } catch (err) {
      console.error('Error fetching questions:', err);
      throw err;
    }
  },

  // Get questions by category
  getQuestionsByCategory: async (category) => {
    try {
      const response = await fetch(`${BASE_URL}/question/category/${encodeURIComponent(category)}`);
      return await handleResponse(response);
    } catch (err) {
      console.error(`Error fetching questions for ${category}:`, err);
      throw err;
    }
  },

  // Add new question
  addQuestion: async (question) => {
    try {
      const response = await fetch(`${BASE_URL}/question/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(question),
      });
      return await handleResponse(response);
    } catch (err) {
      console.error('Error adding question:', err);
      throw err;
    }
  },

  // Update question
  updateQuestion: async (id, question) => {
    try {
      const response = await fetch(`${BASE_URL}/question/update/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(question),
      });
      return await handleResponse(response);
    } catch (err) {
      console.error(`Error updating question ${id}:`, err);
      throw err;
    }
  },

  // Delete question
  deleteQuestion: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/question/delete/${id}`, {
        method: 'DELETE',
      });
      return await handleResponse(response);
    } catch (err) {
      console.error(`Error deleting question ${id}:`, err);
      throw err;
    }
  },
};

export const quizApi = {
  // Create quiz
  createQuiz: async (category, numQ, title) => {
    try {
      const params = new URLSearchParams({ category, numQ, title });
      const response = await fetch(`${BASE_URL}/quiz?${params.toString()}`, {
        method: 'POST',
      });
      return await handleResponse(response);
    } catch (err) {
      console.error('Error creating quiz:', err);
      throw err;
    }
  },

  // Get all quizzes (with fallback if endpoint is not present)
  getAllQuizzes: async () => {
    try {
      const response = await fetch(`${BASE_URL}/quiz/all`);
      if (response.status === 404) {
        return [];
      }
      return await handleResponse(response);
    } catch (err) {
      console.warn('Could not fetch quiz list:', err.message);
      return [];
    }
  },

  // Get questions for taking quiz (without answers)
  getQuizQuestions: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/quiz/get/${id}`);
      return await handleResponse(response);
    } catch (err) {
      console.error(`Error fetching quiz ${id}:`, err);
      throw err;
    }
  },

  // Submit quiz responses and calculate score
  submitQuiz: async (id, responses) => {
    try {
      const response = await fetch(`${BASE_URL}/quiz/submit/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(responses),
      });
      return await handleResponse(response);
    } catch (err) {
      console.error(`Error submitting quiz ${id}:`, err);
      throw err;
    }
  },
};
