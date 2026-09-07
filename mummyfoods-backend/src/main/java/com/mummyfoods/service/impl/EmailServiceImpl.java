package com.mummyfoods.service.impl;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import com.mummyfoods.entity.Order;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.service.EmailService;
import com.mummyfoods.service.InvoiceService;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;
    private final OrderRepository orderRepository;
    private final InvoiceService invoiceService;

    public EmailServiceImpl(
            JavaMailSender mailSender,
            OrderRepository orderRepository,
            InvoiceService invoiceService) {

        this.mailSender = mailSender;
        this.orderRepository = orderRepository;
        this.invoiceService = invoiceService;
    }

    @Override
    public void sendOrderConfirmationEmailWithInvoice(Long orderId) throws Exception {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        byte[] invoice = invoiceService.generateInvoice(orderId);

        MimeMessage message = mailSender.createMimeMessage();

        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setTo(order.getUser().getEmail());

        helper.setSubject("MummyFoods - Order Confirmation");

        helper.setText(
                "Hello " + order.getUser().getFullName() + ",\n\n"
                + "Your order has been confirmed successfully.\n\n"
                + "Order ID : " + order.getId() + "\n"
                + "Amount : ₹" + order.getTotalAmount() + "\n"
                + "Status : " + order.getStatus() + "\n\n"
                + "Please find your invoice attached.\n\n"
                + "Thank you for ordering with MummyFoods!"
        );

        helper.addAttachment(
                "invoice-" + orderId + ".pdf",
                new ByteArrayResource(invoice)
        );

        mailSender.send(message);
    }

    @Override
    public void sendRegistrationOtp(
            String email,
            String fullName,
            String otp) {

        sendOtpEmail(
                email,
                "MummyFoods - Verify Your Email",
                fullName,
                "Your MummyFoods registration OTP is: " + otp
                        + "\n\nThis OTP is valid for 10 minutes."
                        + "\nIf you did not request registration, please ignore this email."
        );
    }

    @Override
    public void sendPasswordResetOtp(
            String email,
            String fullName,
            String otp) {

        sendOtpEmail(
                email,
                "MummyFoods - Password Reset OTP",
                fullName,
                "Your MummyFoods password reset OTP is: " + otp
                        + "\n\nThis OTP is valid for 10 minutes."
                        + "\nIf you did not request a password reset, please ignore this email."
        );
    }

    private void sendOtpEmail(
            String email,
            String subject,
            String fullName,
            String otpMessage) {

        try {
            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper =
                    new MimeMessageHelper(message, false, "UTF-8");

            helper.setTo(email);
            helper.setSubject(subject);

            String name = (fullName == null || fullName.isBlank())
                    ? "there"
                    : fullName;

            helper.setText(
                    "Hello " + name + ",\n\n"
                    + otpMessage
                    + "\n\nRegards,\n"
                    + "MummyFoods Team"
            );

            mailSender.send(message);

        } catch (Exception ex) {
            throw new RuntimeException(
                    "Unable to send OTP email. Please try again later."
            );
        }
    }
}