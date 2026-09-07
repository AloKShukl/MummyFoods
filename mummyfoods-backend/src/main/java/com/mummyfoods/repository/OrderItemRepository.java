package com.mummyfoods.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mummyfoods.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}