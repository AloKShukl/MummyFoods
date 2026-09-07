package com.mummyfoods.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mummyfoods.entity.Order;
import com.mummyfoods.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
	 Optional<Payment> findByRazorpayOrderId(String razorpayOrderId);

	    Optional<Payment> findByRazorpayPaymentId(String razorpayPaymentId);

	    Optional<Payment> findByOrder(Order order);

	    List<Payment> findByUserIdOrderByCreatedAtDesc(Long userId);
}