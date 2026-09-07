package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.entity.DeliveryBoy;

public interface DeliveryBoyService {

    DeliveryBoy register(DeliveryBoy deliveryBoy);

    List<DeliveryBoy> getAll();

    DeliveryBoy getById(Long id);

    DeliveryBoy updateStatus(Long id, String status);

    void assignOrder(Long deliveryBoyId, Long orderId);
    void completeDelivery(Long deliveryBoyId, Long orderId);
}