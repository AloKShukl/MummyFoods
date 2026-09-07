package com.mummyfoods.service.impl;
import com.mummyfoods.service.EmailService;
import java.math.BigDecimal;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.mummyfoods.entity.PaymentMethod;
import com.mummyfoods.entity.OrderStatus;
import com.mummyfoods.dto.CreatePaymentRequest;
import com.mummyfoods.dto.CreatePaymentResponse;
import com.mummyfoods.entity.Order;
import com.mummyfoods.entity.Payment;
import com.mummyfoods.entity.PaymentStatus;
import com.mummyfoods.entity.User;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.repository.PaymentRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.service.PaymentService;
import com.razorpay.RazorpayClient;
import com.mummyfoods.dto.VerifyPaymentRequest;
import com.razorpay.Utils;


@Service
public class PaymentServiceImpl implements PaymentService {
	private final RazorpayClient razorpayClient;
	private final PaymentRepository paymentRepository;
	private final OrderRepository orderRepository;
	private final UserRepository userRepository;
	private final EmailService emailService;
    
    
    @Value("${razorpay.key.id}")
    private String keyId;
    @Value("${razorpay.key.secret}")
    private String keySecret;
    @Value("${razorpay.webhook.secret}")
    private String webhookSecret;

    public PaymentServiceImpl(
            RazorpayClient razorpayClient,
            PaymentRepository paymentRepository,
            OrderRepository orderRepository,
            UserRepository userRepository,
            EmailService emailService) {
    	this.razorpayClient = razorpayClient;
    	this.paymentRepository = paymentRepository;
    	this.orderRepository = orderRepository;
    	this.userRepository = userRepository;
    	this.emailService = emailService;
    }

    @Override
    public CreatePaymentResponse createPayment(CreatePaymentRequest request) throws Exception {

        // Logic agle step me likhenge
    	
    	
    	Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

    	String email = authentication.getName();
    	
    	User user = userRepository.findByEmail(email)
    	        .orElseThrow(() -> new RuntimeException("User not found"));
    	Order order = orderRepository.findById(request.getOrderId())
    	        .orElseThrow(() -> new RuntimeException("Order not found"));
    	if (!order.getUser().getId().equals(user.getId())) {
    	    throw new RuntimeException("You are not allowed to pay for this order.");
    	    
    	}

    	if (order.getStatus() != OrderStatus.PENDING_PAYMENT) {
    		
    	    throw new RuntimeException("Order is not available for payment.");
    	}
    	JSONObject options = new JSONObject();

    	options.put("amount",
    	        order.getTotalAmount().multiply(BigDecimal.valueOf(100)).intValue());
    	
    	options.put("currency", "INR");
    	
    	options.put("receipt", "ORDER_" + order.getId());
    	com.razorpay.Order razorpayOrder =
    	        razorpayClient.orders.create(options);
    	

    
    	Payment payment = paymentRepository
    	        .findByOrder(order)
    	        .orElse(new Payment());
    	PaymentMethod paymentMethod = request.getPaymentMethod();

    	if (paymentMethod == null) 
    	{
    	    paymentMethod = PaymentMethod.ONLINE;
    	}
    	payment.setPaymentMethod(paymentMethod);

    	

    	payment.setOrder(order);
    	payment.setUser(user);
    	payment.setAmount(order.getTotalAmount());
    	payment.setCurrency("INR");
    	if (paymentMethod == PaymentMethod.ONLINE) {
    	    payment.setGateway("RAZORPAY");
    	} else {
    	    payment.setGateway("CASH");
    	}
    	
    	payment.setStatus(PaymentStatus.CREATED);
    	payment.setRazorpayOrderId(
    	        razorpayOrder.get("id").toString());

    	payment = paymentRepository.save(payment);
    	CreatePaymentResponse response =
    	        new CreatePaymentResponse();
    	response.setPaymentId(payment.getId());
    	response.setRazorpayOrderId(payment.getRazorpayOrderId());
    	response.setKeyId(keyId);
    	response.setAmount(payment.getAmount());
    	response.setCurrency(payment.getCurrency());
    	return response;

       
    }
    @Override
    public String verifyPayment(VerifyPaymentRequest request) throws Exception {

        Payment payment = paymentRepository
                .findByRazorpayOrderId(request.getRazorpayOrderId())
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        JSONObject attributes = new JSONObject();

        attributes.put("razorpay_order_id", request.getRazorpayOrderId());
        attributes.put("razorpay_payment_id", request.getRazorpayPaymentId());
        attributes.put("razorpay_signature", request.getRazorpaySignature());

        boolean isValidSignature =
                Utils.verifyPaymentSignature(attributes, keySecret);

        if (!isValidSignature) {

            payment.setStatus(PaymentStatus.FAILED);
            payment.setFailureReason("Invalid Razorpay Signature");
            paymentRepository.save(payment);

            throw new RuntimeException("Invalid payment signature");
        }

        payment.setRazorpayPaymentId(request.getRazorpayPaymentId());
        payment.setStatus(PaymentStatus.SUCCESS);

        paymentRepository.save(payment);

        Order order = payment.getOrder();
        order.setStatus(OrderStatus.CONFIRMED);
        
        
        orderRepository.save(order);
        emailService.sendOrderConfirmationEmailWithInvoice(order.getId());
        return "Payment Verified Successfully";
    }
    @Override
    public void markPaymentFailed(
            String razorpayOrderId,
            String failureReason) {

        Payment payment = paymentRepository
                .findByRazorpayOrderId(razorpayOrderId)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));

        payment.setStatus(PaymentStatus.FAILED);

        if (failureReason != null && !failureReason.isBlank()) {

            payment.setFailureReason(failureReason);

        } else {

            payment.setFailureReason("Razorpay payment failed");
        }

        paymentRepository.save(payment);
    }
}