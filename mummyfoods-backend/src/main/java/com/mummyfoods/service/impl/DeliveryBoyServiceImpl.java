package com.mummyfoods.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import com.mummyfoods.entity.Order;
import com.mummyfoods.entity.DeliveryBoyStatus;
import com.mummyfoods.entity.DeliveryBoy;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.DeliveryBoyRepository;
import com.mummyfoods.service.DeliveryBoyService;
import com.mummyfoods.repository.OrderRepository;

@Service
public class DeliveryBoyServiceImpl implements DeliveryBoyService {

	private final DeliveryBoyRepository deliveryBoyRepository;
	private final OrderRepository orderRepository;

	public DeliveryBoyServiceImpl(DeliveryBoyRepository deliveryBoyRepository, OrderRepository orderRepository) {

		this.deliveryBoyRepository = deliveryBoyRepository;
		this.orderRepository = orderRepository;
	}

	@Override
	public DeliveryBoy register(DeliveryBoy deliveryBoy) {

		deliveryBoy.setStatus(com.mummyfoods.entity.DeliveryBoyStatus.AVAILABLE);

		return deliveryBoyRepository.save(deliveryBoy);
	}

	@Override
	public List<DeliveryBoy> getAll() {

		return deliveryBoyRepository.findAll();
	}

	@Override
	public DeliveryBoy getById(Long id) {

		return deliveryBoyRepository.findById(id).orElseThrow(() -> new RuntimeException("Delivery Boy not found"));
	}

	@Override
	public DeliveryBoy updateStatus(Long id, String status) {

		DeliveryBoy deliveryBoy = deliveryBoyRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Delivery Boy not found"));

		deliveryBoy.setStatus(com.mummyfoods.entity.DeliveryBoyStatus.valueOf(status.toUpperCase()));

		return deliveryBoyRepository.save(deliveryBoy);
	}

	@Override
	public void assignOrder(Long deliveryBoyId, Long orderId) {

		DeliveryBoy deliveryBoy = deliveryBoyRepository.findById(deliveryBoyId)
				.orElseThrow(() -> new ResourceNotFoundException("Delivery Boy not found"));

		Order order = orderRepository.findById(orderId)
				.orElseThrow(() -> new ResourceNotFoundException("Order not found"));

		if (deliveryBoy.getStatus() != DeliveryBoyStatus.AVAILABLE) {
			throw new IllegalStateException("Delivery Boy is not available.");
		}

		if (order.getStatus() != com.mummyfoods.entity.OrderStatus.READY_FOR_PICKUP) {
			throw new IllegalStateException("Only READY_FOR_PICKUP orders can be assigned.");
		}

		if (order.getDeliveryBoy() != null) {
			throw new IllegalStateException("Delivery Boy already assigned.");
		}

		order.setDeliveryBoy(deliveryBoy);
		order.setStatus(com.mummyfoods.entity.OrderStatus.OUT_FOR_DELIVERY);

		deliveryBoy.setStatus(DeliveryBoyStatus.ASSIGNED);

		orderRepository.save(order);
		deliveryBoyRepository.save(deliveryBoy);
	}
	@Override
	public void completeDelivery(Long deliveryBoyId, Long orderId) {

	    DeliveryBoy deliveryBoy = deliveryBoyRepository.findById(deliveryBoyId)
	            .orElseThrow(() ->
	                    new ResourceNotFoundException("Delivery Boy not found"));

	    Order order = orderRepository.findById(orderId)
	            .orElseThrow(() ->
	                    new ResourceNotFoundException("Order not found"));

	    if (order.getDeliveryBoy() == null ||
	        !order.getDeliveryBoy().getId().equals(deliveryBoyId)) {
	        throw new IllegalStateException(
	                "This order is not assigned to the given Delivery Boy.");
	    }

	    if (order.getStatus() != com.mummyfoods.entity.OrderStatus.OUT_FOR_DELIVERY) {
	        throw new IllegalStateException(
	                "Only OUT_FOR_DELIVERY orders can be delivered.");
	    }

	    order.setStatus(com.mummyfoods.entity.OrderStatus.DELIVERED);

	    deliveryBoy.setStatus(DeliveryBoyStatus.AVAILABLE);

	    orderRepository.save(order);
	    deliveryBoyRepository.save(deliveryBoy);
	}

}