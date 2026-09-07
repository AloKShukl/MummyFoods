package com.mummyfoods.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.entity.DeliveryBoy;
import com.mummyfoods.service.DeliveryBoyService;

@RestController
@RequestMapping("/api/delivery-boys")
public class DeliveryBoyController {

    private final DeliveryBoyService deliveryBoyService;

    public DeliveryBoyController(DeliveryBoyService deliveryBoyService) {
        this.deliveryBoyService = deliveryBoyService;
    }

    @PostMapping
    public ResponseEntity<DeliveryBoy> register(
            @RequestBody DeliveryBoy deliveryBoy) {

        return ResponseEntity.ok(
                deliveryBoyService.register(deliveryBoy));
    }

    @GetMapping
    public ResponseEntity<List<DeliveryBoy>> getAll() {

        return ResponseEntity.ok(
                deliveryBoyService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeliveryBoy> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                deliveryBoyService.getById(id));
    }
    @PutMapping("/{id}/status")
    public ResponseEntity<DeliveryBoy> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return ResponseEntity.ok(
                deliveryBoyService.updateStatus(id, status));
    }

    @PutMapping("/{deliveryBoyId}/assign-order/{orderId}")
    public ResponseEntity<String> assignOrder(
            @PathVariable Long deliveryBoyId,
            @PathVariable Long orderId) {

        deliveryBoyService.assignOrder(deliveryBoyId, orderId);

        return ResponseEntity.ok("Order assigned successfully.");
    }
    @PutMapping("/{deliveryBoyId}/deliver/{orderId}")
    public ResponseEntity<String> completeDelivery(
            @PathVariable Long deliveryBoyId,
            @PathVariable Long orderId) {

        deliveryBoyService.completeDelivery(deliveryBoyId, orderId);

        return ResponseEntity.ok("Order delivered successfully.");
    }
}