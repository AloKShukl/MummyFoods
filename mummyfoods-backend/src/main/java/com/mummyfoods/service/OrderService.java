package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.CartResponse;
import com.mummyfoods.dto.OrderResponse;
import com.mummyfoods.dto.PlaceOrderResponse;
import com.mummyfoods.entity.OrderStatus;

public interface OrderService {

    PlaceOrderResponse placeOrder();

    List<OrderResponse> getMyOrders();

    List<OrderResponse> getAllOrders();

    OrderResponse getOrderById(Long orderId);

    OrderResponse updateOrderStatus(Long orderId, OrderStatus status);

    void cancelOrder(Long orderId);

    CartResponse reorder(Long orderId);
}


