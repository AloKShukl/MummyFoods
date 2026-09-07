package com.mummyfoods.service;

public interface InvoiceService {

    byte[] generateInvoice(Long orderId) throws Exception;

}