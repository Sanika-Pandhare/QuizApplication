package Sanika.s.quiz.app.Controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class HomeController {

    @GetMapping(value = "/", produces = MediaType.TEXT_HTML_VALUE)
    public String homeStatus() {
        String currentTime = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        return """
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>QuizApp Backend Status</title>
                <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body {
                        font-family: 'Plus Jakarta Sans', sans-serif;
                        background: #0b0f19;
                        color: #f9fafb;
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 1.5rem;
                        background-image: 
                            radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
                            radial-gradient(at 100% 100%, rgba(217, 70, 239, 0.12) 0px, transparent 50%);
                    }
                    .card {
                        background: rgba(17, 24, 39, 0.85);
                        backdrop-filter: blur(16px);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 24px;
                        max-width: 680px;
                        width: 100%;
                        padding: 2.5rem;
                        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
                    }
                    .badge-online {
                        display: inline-flex;
                        align-items: center;
                        gap: 0.5rem;
                        background: rgba(16, 185, 129, 0.15);
                        border: 1px solid rgba(16, 185, 129, 0.4);
                        color: #34d399;
                        padding: 0.4rem 1rem;
                        border-radius: 9999px;
                        font-size: 0.85rem;
                        font-weight: 700;
                        letter-spacing: 0.05em;
                        text-transform: uppercase;
                        margin-bottom: 1.5rem;
                    }
                    .pulse-dot {
                        width: 10px;
                        height: 10px;
                        background: #10b981;
                        border-radius: 50%;
                        box-shadow: 0 0 12px #10b981;
                        animation: pulse 2s infinite;
                    }
                    @keyframes pulse {
                        0% { transform: scale(0.95); opacity: 0.8; }
                        50% { transform: scale(1.3); opacity: 1; }
                        100% { transform: scale(0.95); opacity: 0.8; }
                    }
                    h1 {
                        font-size: 2rem;
                        font-weight: 800;
                        margin-bottom: 0.5rem;
                        background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }
                    p {
                        color: #9ca3af;
                        font-size: 1rem;
                        margin-bottom: 2rem;
                    }
                    .info-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 1rem;
                        margin-bottom: 2rem;
                    }
                    .info-box {
                        background: rgba(255, 255, 255, 0.03);
                        border: 1px solid rgba(255, 255, 255, 0.08);
                        border-radius: 14px;
                        padding: 1rem 1.25rem;
                    }
                    .info-label {
                        font-size: 0.75rem;
                        color: #6b7280;
                        text-transform: uppercase;
                        font-weight: 700;
                        letter-spacing: 0.05em;
                    }
                    .info-val {
                        font-size: 1.1rem;
                        font-weight: 700;
                        color: #f3f4f6;
                        margin-top: 0.25rem;
                    }
                    .endpoints-title {
                        font-size: 0.95rem;
                        font-weight: 700;
                        color: #c7d2fe;
                        margin-bottom: 0.75rem;
                    }
                    .endpoint-item {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 0.6rem 0.85rem;
                        background: rgba(255, 255, 255, 0.02);
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        border-radius: 8px;
                        margin-bottom: 0.5rem;
                        font-size: 0.85rem;
                        font-family: monospace;
                    }
                    .method {
                        font-weight: 800;
                        padding: 0.2rem 0.5rem;
                        border-radius: 4px;
                        font-size: 0.75rem;
                    }
                    .method-get { background: rgba(59, 130, 246, 0.2); color: #60a5fa; }
                    .method-post { background: rgba(16, 185, 129, 0.2); color: #34d399; }
                    .method-put { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
                    .method-delete { background: rgba(239, 68, 68, 0.2); color: #f87171; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="badge-online">
                        <span class="pulse-dot"></span>
                        Backend Server Running & Active
                    </div>
                    <h1>Quiz Application API</h1>
                    <p>Spring Boot backend is live and actively connected to PostgreSQL database.</p>

                    <div class="info-grid">
                        <div class="info-box">
                            <div class="info-label">Port</div>
                            <div class="info-val">8081</div>
                        </div>
                        <div class="info-box">
                            <div class="info-label">Framework</div>
                            <div class="info-val">Spring Boot 3.5.5</div>
                        </div>
                        <div class="info-box">
                            <div class="info-label">Database</div>
                            <div class="info-val">PostgreSQL (Studentdb)</div>
                        </div>
                        <div class="info-box">
                            <div class="info-label">Status Checked At</div>
                            <div class="info-val" style="font-size: 0.95rem;">""" + currentTime + """</div>
                        </div>
                    </div>

                    <div class="endpoints-title">Active API Endpoints</div>
                    <div class="endpoint-item">
                        <span>/question/allQuestions</span>
                        <span class="method method-get">GET</span>
                    </div>
                    <div class="endpoint-item">
                        <span>/question/category/{category}</span>
                        <span class="method method-get">GET</span>
                    </div>
                    <div class="endpoint-item">
                        <span>/question/add</span>
                        <span class="method method-post">POST</span>
                    </div>
                    <div class="endpoint-item">
                        <span>/quiz/all</span>
                        <span class="method method-get">GET</span>
                    </div>
                    <div class="endpoint-item">
                        <span>/quiz/get/{id}</span>
                        <span class="method method-get">GET</span>
                    </div>
                    <div class="endpoint-item">
                        <span>/quiz/submit/{id}</span>
                        <span class="method method-post">POST</span>
                    </div>
                </div>
            </body>
            </html>
            """;
    }

    @GetMapping(value = "/status", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> statusJson() {
        Map<String, Object> status = new HashMap<>();
        status.put("status", "UP");
        status.put("message", "Spring Boot Quiz Application is running smoothly");
        status.put("port", 8081);
        status.put("timestamp", LocalDateTime.now().toString());
        return ResponseEntity.ok(status);
    }
}
