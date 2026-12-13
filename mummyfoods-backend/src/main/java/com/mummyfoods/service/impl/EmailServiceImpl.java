
package com.mummyfoods.service.impl;

import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import com.mummyfoods.entity.Order;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.service.EmailService;
import com.mummyfoods.service.InvoiceService;

@Service
public class EmailServiceImpl implements EmailService {

    private static final Logger log =
            LoggerFactory.getLogger(EmailServiceImpl.class);

    private final OrderRepository orderRepository;
    private final InvoiceService invoiceService;
    private final RestClient restClient;

    @Value("${brevo.api.key}")
    private String apiKey;

    @Value("${brevo.sender.email}")
    private String senderEmail;

    @Value("${brevo.sender.name:MummyFoods}")
    private String senderName;

    public EmailServiceImpl(
            OrderRepository orderRepository,
            InvoiceService invoiceService) {

        this.orderRepository = orderRepository;
        this.invoiceService = invoiceService;

        this.restClient = RestClient.builder()
                .baseUrl("https://api.brevo.com/v3")
                .build();
    }

    @Override
    public void sendOrderConfirmationEmailWithInvoice(
            Long orderId) throws Exception {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        byte[] invoice = invoiceService.generateInvoice(orderId);

        String subject = "MummyFoods - Order Confirmation";

        String message =
                "Hello " + order.getUser().getFullName() + ",\n\n"
                + "Your order has been confirmed successfully.\n\n"
                + "Order ID: " + order.getId() + "\n"
                + "Amount: ₹" + order.getTotalAmount() + "\n"
                + "Status: " + order.getStatus() + "\n\n"
                + "Please find your invoice attached.\n\n"
                + "Thank you for ordering with MummyFoods!";

        sendEmail(
                order.getUser().getEmail(),
                subject,
                message,
                invoice,
                "invoice-" + orderId + ".pdf"
        );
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
                + "\nIf you did not request registration, "
                + "please ignore this email."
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
                + "\nIf you did not request a password reset, "
                + "please ignore this email."
        );
    }

    private void sendOtpEmail(
            String email,
            String subject,
            String fullName,
            String otpMessage) {

        String name = (fullName == null || fullName.isBlank())
                ? "there"
                : fullName;

        String message =
                "Hello " + name + ",\n\n"
                + otpMessage
                + "\n\nRegards,\n"
                + "MummyFoods Team";

        sendEmail(email, subject, message, null, null);
    }

    private void sendEmail(
            String email,
            String subject,
            String message,
            byte[] attachment,
            String attachmentName) {

        Map<String, Object> body = new HashMap<>();

        body.put("sender", Map.of(
                "name", senderName,
                "email", senderEmail
        ));

        body.put("to", List.of(
                Map.of("email", email)
        ));

        body.put("subject", subject);
        body.put("textContent", message);

        if (attachment != null) {

            body.put("attachment", List.of(
                    Map.of(
                            "name", attachmentName,
                            "content", Base64.getEncoder()
                                    .encodeToString(attachment)
                    )
            ));
        }

        try {

            restClient.post()
                    .uri("/smtp/email")
                    .header("api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .toBodilessEntity();

            log.info("Email accepted by Brevo");

        } catch (RestClientResponseException ex) {

            log.error("Brevo API failed with HTTP status: {}",
                    ex.getStatusCode());

            throw new RuntimeException(
                    "Unable to send email. Please try again later."
            );

        } catch (Exception ex) {

            log.error("Email request failed: {}",
                    ex.getClass().getSimpleName());

            throw new RuntimeException(
                    "Unable to send email. Please try again later."
            );
        }
    }
}
