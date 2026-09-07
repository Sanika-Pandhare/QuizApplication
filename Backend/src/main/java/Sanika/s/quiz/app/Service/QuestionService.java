package Sanika.s.quiz.app.Service;

import Sanika.s.quiz.app.Dao.QuestionDao;
import Sanika.s.quiz.app.model.Questions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {
    @Autowired
    QuestionDao questionDao;

    public ResponseEntity<List<Questions>> getAllQuestions() {
        try {
            return new ResponseEntity<>(questionDao.findAll(), HttpStatus.OK);
        }catch (Exception e)
        {
            e.printStackTrace();
        }
        return new ResponseEntity<>(new ArrayList<>(),HttpStatus.BAD_REQUEST);
    }



    public ResponseEntity <List<Questions>> getQuestionsByCategory(String category) {

        try {
            return new ResponseEntity<>(questionDao.findByCategory(category), HttpStatus.OK);
        }catch(Exception e)
        {
            e.printStackTrace();

        }
        return new ResponseEntity<>(questionDao.findByCategory(category), HttpStatus.BAD_REQUEST);
    }



    public ResponseEntity<String> addQuestion(Questions questions) {
        try {
            questionDao.save(questions);
            return new ResponseEntity<>("success", HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Failed to add question: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }





    public ResponseEntity<String> updateQuestion(int id, Questions questions) {
        try {
            questions.setId(id);          // make sure ID stays same
            questionDao.save(questions);  // save() updates if ID already exists
            return new ResponseEntity<>("Question updated successfully", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Failed to update question: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    public ResponseEntity<String> deleteQuestion(int id) {
        try {
            if (!questionDao.existsById(id)) {
                return new ResponseEntity<>("Question with id " + id + " not found", HttpStatus.NOT_FOUND);
            }
            questionDao.deleteById(id);
            return new ResponseEntity<>("Question deleted successfully", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Failed to delete question: " + e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }


}
