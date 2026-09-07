package com.mummyfoods.dto;

import com.mummyfoods.entity.PaymentMethod;

public class CreatePaymentRequest {

    private Long orderId;

    private PaymentMethod paymentMethod;

    public CreatePaymentRequest() {
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
}