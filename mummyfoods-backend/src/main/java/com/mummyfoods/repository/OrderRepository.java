package com.mummyfoods.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mummyfoods.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Order> findByDeliveryBoyId(Long deliveryBoyId);
}