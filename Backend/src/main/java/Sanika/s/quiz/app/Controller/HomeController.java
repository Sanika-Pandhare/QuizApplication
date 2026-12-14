
package Sanika.s.quiz.app.Controller;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class HomeController {

    // Home page
    @GetMapping(value = "/", produces = MediaType.TEXT_HTML_VALUE)
    public String homeStatus() {

        String currentTime = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

        return """
                <!DOCTYPE html>
                <html lang="en">

                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">

                    <title>QuizApp Backend Status</title>

                    <style>

                        * {
                            margin: 0;
                            padding: 0;
                            box-sizing: border-box;
                        }

                        body {
                            font-family: Arial, sans-serif;
                            background: #0b0f19;
                            color: #f9fafb;
                            min-height: 100vh;

                            display: flex;
                            align-items: center;
                            justify-content: center;

                            padding: 30px;

                            background-image:
                                radial-gradient(
                                    at 0% 0%,
                                    rgba(99, 102, 241, 0.15) 0px,
                                    transparent 50%
                                ),
                                radial-gradient(
                                    at 100% 100%,
                                    rgba(217, 70, 239, 0.12) 0px,
                                    transparent 50%
                                );
                        }

                        .card {
                            background: rgba(17, 24, 39, 0.95);

                            border: 1px solid rgba(255, 255, 255, 0.1);

                            border-radius: 24px;

                            max-width: 680px;
                            width: 100%;

                            padding: 40px;

                            box-shadow:
                                0 20px 50px rgba(0, 0, 0, 0.5);
                        }

                        .badge-online {
                            display: inline-flex;

                            align-items: center;

                            gap: 8px;

                            background: rgba(16, 185, 129, 0.15);

                            border: 1px solid rgba(16, 185, 129, 0.4);

                            color: #34d399;

                            padding: 8px 16px;

                            border-radius: 9999px;

                            font-size: 14px;

                            font-weight: bold;

                            margin-bottom: 25px;
                        }

                        .pulse-dot {
                            width: 10px;
                            height: 10px;

                            background: #10b981;

                            border-radius: 50%;

                            box-shadow: 0 0 12px #10b981;
                        }

                        h1 {
                            font-size: 32px;

                            margin-bottom: 10px;

                            color: #8b5cf6;
                        }

                        p {
                            color: #9ca3af;

                            font-size: 16px;

                            margin-bottom: 30px;
                        }

                        .info-grid {
                            display: grid;

                            grid-template-columns: repeat(2, 1fr);

                            gap: 15px;

                            margin-bottom: 30px;
                        }

                        .info-box {
                            background: rgba(255, 255, 255, 0.04);

                            border: 1px solid rgba(255, 255, 255, 0.08);

                            border-radius: 14px;

                            padding: 18px;
                        }

                        .info-label {
                            font-size: 12px;

                            color: #6b7280;

                            text-transform: uppercase;

                            font-weight: bold;

                            margin-bottom: 6px;
                        }

                        .info-val {
                            font-size: 16px;

                            font-weight: bold;

                            color: #f3f4f6;
                        }

                        .endpoints-title {
                            font-size: 18px;

                            font-weight: bold;

                            color: #c7d2fe;

                            margin-bottom: 15px;
                        }

                        .endpoint-item {
                            display: flex;

                            justify-content: space-between;

                            align-items: center;

                            padding: 12px 15px;

                            background: rgba(255, 255, 255, 0.03);

                            border: 1px solid rgba(255, 255, 255, 0.05);

                            border-radius: 8px;

                            margin-bottom: 8px;

                            font-size: 14px;

                            font-family: monospace;
                        }

                        .method {
                            font-weight: bold;

                            padding: 4px 8px;

                            border-radius: 5px;

                            font-size: 12px;
                        }

                        .method-get {
                            background: rgba(59, 130, 246, 0.2);

                            color: #60a5fa;
                        }

                        .method-post {
                            background: rgba(16, 185, 129, 0.2);

                            color: #34d399;
                        }

                        @media (max-width: 600px) {

                            .card {
                                padding: 25px;
                            }

                            .info-grid {
                                grid-template-columns: 1fr;
                            }

                            h1 {
                                font-size: 26px;
                            }

                        }

                    </style>

                </head>

                <body>

                    <div class="card">

                        <div class="badge-online">

                            <span class="pulse-dot"></span>

                            Backend Server Running & Active

                        </div>

                        <h1>
                            Quiz Application API
                        </h1>

                        <p>
                            Spring Boot backend is live and actively connected
                            to PostgreSQL database.
                        </p>

                        <div class="info-grid">

                            <div class="info-box">

                                <div class="info-label">
                                    Port
                                </div>

                                <div class="info-val">
                                    8081
                                </div>

                            </div>


                            <div class="info-box">

                                <div class="info-label">
                                    Framework
                                </div>

                                <div class="info-val">
                                    Spring Boot
                                </div>

                            </div>


                            <div class="info-box">

                                <div class="info-label">
                                    Database
                                </div>

                                <div class="info-val">
                                    PostgreSQL
                                </div>

                            </div>


                            <div class="info-box">

                                <div class="info-label">
                                    Status Checked At
                                </div>

                                <div class="info-val">
                                    %s
                                </div>

                            </div>

                        </div>


                        <div class="endpoints-title">
                            Active API Endpoints
                        </div>


                        <div class="endpoint-item">

                            <span>
                                /question/allQuestions
                            </span>

                            <span class="method method-get">
                                GET
                            </span>

                        </div>


                        <div class="endpoint-item">

                            <span>
                                /question/category/{category}
                            </span>

                            <span class="method method-get">
                                GET
                            </span>

                        </div>


                        <div class="endpoint-item">

                            <span>
                                /question/add
                            </span>

                            <span class="method method-post">
                                POST
                            </span>

                        </div>


                        <div class="endpoint-item">

                            <span>
                                /quiz/all
                            </span>

                            <span class="method method-get">
                                GET
                            </span>

                        </div>


                        <div class="endpoint-item">

                            <span>
                                /quiz/get/{id}
                            </span>

                            <span class="method method-get">
                                GET
                            </span>

                        </div>


                        <div class="endpoint-item">

                            <span>
                                /quiz/submit/{id}
                            </span>

                            <span class="method method-post">
                                POST
                            </span>

                        </div>

                    </div>

                </body>

                </html>
                """.formatted(currentTime);
    }


    // JSON status endpoint
    @GetMapping(
            value = "/status",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<Map<String, Object>> statusJson() {

        Map<String, Object> status = new HashMap<>();

        status.put("status", "UP");

        status.put(
                "message",
                "Spring Boot Quiz Application is running smoothly"
        );

        status.put("port", 8081);

        status.put(
                "timestamp",
                LocalDateTime.now().toString()
        );

        return ResponseEntity.ok(status);
    }
}
