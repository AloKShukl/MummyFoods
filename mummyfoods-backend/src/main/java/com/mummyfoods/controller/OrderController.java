package com.mummyfoods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.mummyfoods.dto.OrderResponse;
import com.mummyfoods.dto.PlaceOrderResponse;
import com.mummyfoods.service.OrderService;
import com.mummyfoods.entity.OrderStatus;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/place")
    public ResponseEntity<PlaceOrderResponse> placeOrder() {

        return ResponseEntity.ok(orderService.placeOrder());
    }
    @GetMapping("/my-orders")
    public ResponseEntity<java.util.List<OrderResponse>> getMyOrders() {

        return ResponseEntity.ok(orderService.getMyOrders());
    }
    @GetMapping("/admin/all")
    public ResponseEntity<java.util.List<OrderResponse>> getAllOrders() {

        return ResponseEntity.ok(orderService.getAllOrders());
    }
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(orderService.getOrderById(orderId));
    }
    @DeleteMapping("/{orderId}")
    public ResponseEntity<String> cancelOrder(@PathVariable Long orderId) {

        orderService.cancelOrder(orderId);

        return ResponseEntity.ok("Order cancelled successfully");
    }
    
    @PostMapping("/{orderId}/reorder")
    public ResponseEntity<com.mummyfoods.dto.CartResponse> reorder(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(
                orderService.reorder(orderId)
        );
    }
    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam OrderStatus status) {

        return ResponseEntity.ok(
                orderService.updateOrderStatus(orderId, status));
    }
}
