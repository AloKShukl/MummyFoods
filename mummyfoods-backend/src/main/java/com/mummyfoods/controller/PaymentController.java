package com.mummyfoods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.dto.CreatePaymentRequest;
import com.mummyfoods.dto.CreatePaymentResponse;
import com.mummyfoods.service.PaymentService;
import com.mummyfoods.dto.VerifyPaymentRequest;
import com.mummyfoods.dto.VerifyPaymentResponse;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/create")
    public ResponseEntity<CreatePaymentResponse> createPayment(
            @RequestBody CreatePaymentRequest request) throws Exception {

        return ResponseEntity.ok(paymentService.createPayment(request));
    }
    @PostMapping("/verify")
    public ResponseEntity<VerifyPaymentResponse> verifyPayment(
            @RequestBody VerifyPaymentRequest request) throws Exception {

        String message = paymentService.verifyPayment(request);

        VerifyPaymentResponse response = new VerifyPaymentResponse();
        response.setMessage(message);

        return ResponseEntity.ok(response);
    }
    @PostMapping("/failed")
    public ResponseEntity<String> paymentFailed(
            @RequestParam String razorpayOrderId,
            @RequestParam(required = false) String failureReason) {

        paymentService.markPaymentFailed(
                razorpayOrderId,
                failureReason
        );

        return ResponseEntity.ok("Payment marked as failed");
    }
}