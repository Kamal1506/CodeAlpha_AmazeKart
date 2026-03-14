package com.amazekart.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "orders")
public class Order {
    @Id
    private String id;
    
    private String userId;
    
    private List<OrderItem> items;
    
    private double totalAmount;
    
    private double discountAmount;
    
    private double finalAmount;
    
    private String paymentMethod;
    
    private String paymentStatus;
    
    private String orderStatus;
    
    private User.Address shippingAddress;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    private String trackingNumber;
    
    @Data
    public static class OrderItem {
        private String productId;
        private String productTitle;
        private String productImage;
        private double price;
        private int quantity;
        private double totalPrice;
        private String size;
        private String color;
    }
}