package com.amazekart.controller;

import com.amazekart.dto.ApiResponse;
import com.amazekart.model.Order;
import com.amazekart.model.User;
import com.amazekart.repository.UserRepository;
import com.amazekart.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {
    
    @Autowired
    private OrderService orderService;

    @Autowired
    private UserRepository userRepository;
    
    private String getCurrentUserId() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String email = userDetails.getUsername();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"))
                .getId();
    }

    public static class CheckoutRequest {
        private String paymentMethod;
        private User.Address shippingAddress;

        public String getPaymentMethod() {
            return paymentMethod;
        }

        public void setPaymentMethod(String paymentMethod) {
            this.paymentMethod = paymentMethod;
        }

        public User.Address getShippingAddress() {
            return shippingAddress;
        }

        public void setShippingAddress(User.Address shippingAddress) {
            this.shippingAddress = shippingAddress;
        }
    }
    
    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody Map<String, String> request) {
        try {
            String userId = getCurrentUserId();
            String paymentMethod = request.get("paymentMethod");
            String addressId = request.get("addressId");
            
            Order order = orderService.createOrder(userId, paymentMethod, addressId);
            return ResponseEntity.ok(new ApiResponse(true, "Order placed successfully", order));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@RequestBody CheckoutRequest request) {
        try {
            String userId = getCurrentUserId();
            String paymentMethod = request.getPaymentMethod();
            if (paymentMethod == null || paymentMethod.isBlank()) {
                paymentMethod = "COD";
            }

            User.Address shippingAddress = request.getShippingAddress();
            Order order = orderService.createOrderWithAddress(userId, paymentMethod, shippingAddress);
            return ResponseEntity.ok(new ApiResponse(true, "Order placed successfully", order));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/user")
    public ResponseEntity<?> getUserOrders() {
        String userId = getCurrentUserId();
        List<Order> orders = orderService.getUserOrders(userId);
        return ResponseEntity.ok(new ApiResponse(true, "Orders fetched", orders));
    }
    
    @GetMapping("/{orderId}")
    public ResponseEntity<?> getOrderById(@PathVariable String orderId) {
        try {
            Order order = orderService.getOrderById(orderId);
            return ResponseEntity.ok(new ApiResponse(true, "Order found", order));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
