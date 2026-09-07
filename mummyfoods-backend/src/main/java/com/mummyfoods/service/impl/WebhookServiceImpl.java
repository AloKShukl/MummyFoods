package com.mummyfoods.service.impl;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.json.JSONObject;

import com.mummyfoods.entity.Order;
import com.mummyfoods.entity.OrderStatus;
import com.mummyfoods.entity.Payment;
import com.mummyfoods.entity.PaymentStatus;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.repository.PaymentRepository;
import com.mummyfoods.service.WebhookService;

@Service
public class WebhookServiceImpl implements WebhookService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    @Value("${razorpay.webhook.secret}")
    private String webhookSecret;

    public WebhookServiceImpl(PaymentRepository paymentRepository,
                              OrderRepository orderRepository) {

        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
    }

    @Override
    public void processRazorpayWebhook(String payload, String signature) throws Exception {

        JSONObject json = new JSONObject(payload);

        String event = json.getString("event");

        if (!"payment.captured".equals(event)) {
            return;
        }

    }
}
