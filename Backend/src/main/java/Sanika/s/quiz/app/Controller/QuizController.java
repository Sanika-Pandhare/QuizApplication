package Sanika.s.quiz.app.Controller;

import Sanika.s.quiz.app.Service.QuizService;
import Sanika.s.quiz.app.model.QuestionWrapper;
import Sanika.s.quiz.app.model.Questions;

import Sanika.s.quiz.app.model.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("quiz")
public class QuizController {

@Autowired
QuizService quizService;

    @GetMapping("all")
    public ResponseEntity<List<Sanika.s.quiz.app.model.Quiz>> getAllQuizzes() {
        return quizService.getAllQuizzes();
    }

    @PostMapping
    public ResponseEntity<String>createQuiz(@RequestParam String category ,@RequestParam int numQ,@RequestParam String title)
    {
        return quizService.createQuiz(category,numQ,title) ;

    }
    @GetMapping("get/{id}")
    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(@PathVariable Integer id)
    {
        return quizService.getQuizQuestions(id);

    }

    @PostMapping("submit/{id}")
    public ResponseEntity<Integer> submitQuiz(@PathVariable Integer id , @RequestBody List<Response> responses)
    {
        return quizService.calculateResult(id,responses);
    }

}
