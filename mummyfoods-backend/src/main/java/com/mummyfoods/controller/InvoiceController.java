package com.mummyfoods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.service.InvoiceService;

@RestController
@RequestMapping("/api/v1/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<byte[]> downloadInvoice(
            @PathVariable Long orderId) throws Exception {

        byte[] pdf = invoiceService.generateInvoice(orderId);

        return ResponseEntity.ok()
                .header("Content-Disposition",
                        "attachment; filename=invoice-" + orderId + ".pdf")
                .header("Content-Type", "application/pdf")
                .body(pdf);
    }

}