package tech.nayan.aibot.ai.chatbot.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import tech.nayan.aibot.ai.chatbot.services.GeminiService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class ChatBotController {
    @Autowired
    public GeminiService geminiService;

    @PostMapping("/ask")
    public String ask(@RequestParam String prompt){
        return geminiService.askWebsiteChatBot(prompt);
    }
}
