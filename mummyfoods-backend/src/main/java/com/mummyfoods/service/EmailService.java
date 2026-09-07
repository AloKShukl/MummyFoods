package com.mummyfoods.service;

public interface EmailService {

    void sendOrderConfirmationEmailWithInvoice(Long orderId) throws Exception;

    void sendRegistrationOtp(String email, String fullName, String otp);

    void sendPasswordResetOtp(String email, String fullName, String otp);
}