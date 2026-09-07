package Sanika.s.quiz.app.Controller;

import Sanika.s.quiz.app.model.Questions;
import Sanika.s.quiz.app.Service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("question")
public class QuestionController {

    @Autowired
    QuestionService questionService;

    @GetMapping("/allQuestions")
    public ResponseEntity<List<Questions>> getAllQuestions() {
        return questionService.getAllQuestions();
    }

    @GetMapping("category/{category}")
    public ResponseEntity <List<Questions>>getQuestionsByCategory( @PathVariable String category)
    {
       return questionService.getQuestionsByCategory(category);

    }

    @PostMapping ("add")
    public ResponseEntity<String> addQuestion(@RequestBody Questions questions)
    {
        return questionService.addQuestion(questions);

    }

    @PutMapping("update/{id}")
    public ResponseEntity<String> updateQuestion(@PathVariable int id, @RequestBody Questions questions) {
        return questionService.updateQuestion(id, questions);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<String> deleteQuestion(@PathVariable int id) {
        return questionService.deleteQuestion(id);
    }


}
