package com.example.demo.kafka;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    private final MessageBroadcaster broadcaster;

    public KafkaConsumerService(MessageBroadcaster broadcaster) {
        this.broadcaster = broadcaster;
    }

    @KafkaListener(topics = "my-topic", groupId = "demo-group")
    public void listen(String message) {
        System.out.println("Received: " + message);
        broadcaster.broadcast(message);
    }
}
