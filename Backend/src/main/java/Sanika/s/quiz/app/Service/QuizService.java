package Sanika.s.quiz.app.Service;

import Sanika.s.quiz.app.Dao.QuestionDao;
import Sanika.s.quiz.app.Dao.QuizDao;
import Sanika.s.quiz.app.model.QuestionWrapper;
import Sanika.s.quiz.app.model.Questions;
import Sanika.s.quiz.app.model.Quiz;
import Sanika.s.quiz.app.model.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class QuizService {

    @Autowired
    QuizDao quizDao;

    @Autowired
    QuestionDao questionDao;

    public ResponseEntity<String> createQuiz(String category, int numQ, String title) {
        try {
            List<Questions> questions = questionDao.findRandomQuestionByCategory(category, numQ);

            if (questions == null || questions.size() < numQ) {
                return new ResponseEntity<>("Not enough questions available in this category", HttpStatus.BAD_REQUEST);
            }

            Quiz quiz = new Quiz();
            quiz.setTitle(title);
            quiz.setQuestions(questions);

            quizDao.save(quiz);
            return new ResponseEntity<>("Quiz created successfully", HttpStatus.CREATED);

        } catch (Exception e) {
            return new ResponseEntity<>("Failed to create quiz: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(Integer id) {
        Optional<Quiz>quiz =quizDao.findById(id);
        List<Questions>questionsFromDB=quiz.get().getQuestions();
        List<QuestionWrapper>questionsForUser=new ArrayList<>();

        for(Questions q:questionsFromDB)
        {
            QuestionWrapper qw=new QuestionWrapper(q.getId(),q.getQuestionTitle(),q.getOption_1(),q.getOption_2(),q.getOption_3(),q.getOption_4());
            questionsForUser.add(qw);

        }
        return new ResponseEntity<>(questionsForUser,HttpStatus.OK);

    }

    public ResponseEntity<List<Quiz>> getAllQuizzes() {
        try {
            return new ResponseEntity<>(quizDao.findAll(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(new ArrayList<>(), HttpStatus.BAD_REQUEST);
        }
    }

    public ResponseEntity<Integer> calculateResult(Integer id, List<Response> responses) {
        Quiz quiz=quizDao.findById(id).get();
        List<Questions> questions=quiz.getQuestions();
         int right=0;
         int i=0;
        for(Response response:responses)
        {
            if(response.getResponse().equals(questions.get(i).getAnswer()))
                right++;

            i++;

        }
        return new ResponseEntity<>(right,HttpStatus.OK);
    }
}