package com.amazekart.service;

import com.amazekart.model.Cart;
import com.amazekart.model.Order;
import com.amazekart.model.User;
import com.amazekart.repository.OrderRepository;
import com.amazekart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private CartService cartService;

    public Order createOrder(String userId, String paymentMethod, String addressId) {
        Cart cart = cartService.getCartByUserId(userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }
        
        // Get selected address
        User.Address shippingAddress = user.getAddresses().stream()
                .filter(addr -> addr.getId().equals(addressId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Address not found"));
        
        Order order = new Order();
        order.setUserId(userId);
        order.setItems(cart.getItems().stream().map(item -> {
            Order.OrderItem orderItem = new Order.OrderItem();
            orderItem.setProductId(item.getProductId());
            orderItem.setProductTitle(item.getProductTitle());
            orderItem.setProductImage(item.getProductImage());
            orderItem.setPrice(item.getPrice());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setTotalPrice(item.getTotalPrice());
            orderItem.setSize(item.getSize());
            orderItem.setColor(item.getColor());
            return orderItem;
        }).toList());
        
        order.setTotalAmount(cart.getTotalPrice());
        order.setDiscountAmount(0);
        order.setFinalAmount(cart.getTotalPrice());
        order.setPaymentMethod(paymentMethod);
        order.setPaymentStatus("PENDING");
        order.setOrderStatus("CONFIRMED");
        order.setShippingAddress(shippingAddress);
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        order.setTrackingNumber(generateTrackingNumber());
        
        Order savedOrder = orderRepository.save(order);
        
        // Clear cart after order placement
        cartService.clearCart(userId);
        
        return savedOrder;
    }

    public Order createOrderWithAddress(String userId, String paymentMethod, User.Address shippingAddress) {
        Cart cart = cartService.getCartByUserId(userId);
        userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        if (shippingAddress == null) {
            throw new RuntimeException("Shipping address is required");
        }

        Order order = new Order();
        order.setUserId(userId);
        order.setItems(cart.getItems().stream().map(item -> {
            Order.OrderItem orderItem = new Order.OrderItem();
            orderItem.setProductId(item.getProductId());
            orderItem.setProductTitle(item.getProductTitle());
            orderItem.setProductImage(item.getProductImage());
            orderItem.setPrice(item.getPrice());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setTotalPrice(item.getTotalPrice());
            orderItem.setSize(item.getSize());
            orderItem.setColor(item.getColor());
            return orderItem;
        }).toList());

        order.setTotalAmount(cart.getTotalPrice());
        order.setDiscountAmount(0);
        order.setFinalAmount(cart.getTotalPrice());
        order.setPaymentMethod(paymentMethod);
        order.setPaymentStatus("PENDING");
        order.setOrderStatus("CONFIRMED");
        order.setShippingAddress(shippingAddress);
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        order.setTrackingNumber(generateTrackingNumber());

        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(userId);

        return savedOrder;
    }
    
    public List<Order> getUserOrders(String userId) {
        return orderRepository.findByUserId(userId);
    }
    
    public Order getOrderById(String orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    
    public Order updateOrderStatus(String orderId, String status) {
        Order order = getOrderById(orderId);
        order.setOrderStatus(status);
        order.setUpdatedAt(LocalDateTime.now());
        return orderRepository.save(order);
    }
    
    private String generateTrackingNumber() {
        return "AMZ" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
