package com.mummyfoods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.service.EmailService;

@RestController
@RequestMapping("/api/v1/email")
public class EmailController {

    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/test/{orderId}")
    public ResponseEntity<String> sendTestEmail(
            @PathVariable Long orderId) throws Exception {

        emailService.sendOrderConfirmationEmailWithInvoice(orderId);

        return ResponseEntity.ok("Email Sent Successfully");
    }
}