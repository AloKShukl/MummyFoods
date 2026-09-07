package com.mummyfoods.service;

public interface WebhookService {

    void processRazorpayWebhook(String payload, String signature) throws Exception;

}