package com.mummyfoods.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mummyfoods.entity.DeliveryBoy;

public interface DeliveryBoyRepository extends JpaRepository<DeliveryBoy, Long> {

    Optional<DeliveryBoy> findByEmail(String email);

    Optional<DeliveryBoy> findByUserId(Long userId);
}