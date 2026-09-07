package com.mummyfoods.service;

import com.mummyfoods.dto.CreatePaymentRequest;
import com.mummyfoods.dto.CreatePaymentResponse;
import com.mummyfoods.dto.VerifyPaymentRequest;

public interface PaymentService {

    CreatePaymentResponse createPayment(CreatePaymentRequest request) throws Exception;
    String verifyPayment(VerifyPaymentRequest request) throws Exception;
    void markPaymentFailed(
            String razorpayOrderId,
            String failureReason);

}