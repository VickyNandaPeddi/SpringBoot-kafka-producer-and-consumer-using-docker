package com.example.demo.controller;

import com.example.demo.kafka.KafkaProducerService;
import com.example.demo.kafka.MessageBroadcaster;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class MessageController {

    private final KafkaProducerService producerService;
    private final MessageBroadcaster broadcaster;

    public MessageController(KafkaProducerService producerService, MessageBroadcaster broadcaster) {
        this.producerService = producerService;
        this.broadcaster = broadcaster;
    }

    @PostMapping("/messages")
    public ResponseEntity<String> sendMessage(@RequestBody String message) {
        producerService.sendMessage(message);
        return ResponseEntity.ok("Message sent");
    }

    @GetMapping("/stream")
    public SseEmitter streamMessages() {
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);
        broadcaster.addEmitter(emitter);
        return emitter;
    }
}
