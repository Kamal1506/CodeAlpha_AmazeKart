package com.amazekart.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Document(collection = "users")
public class User {
    @Id
    private String id;
    
    private String name;
    
    @Indexed(unique = true)
    private String email;
    
    @Indexed(unique = true)
    private String phone;
    
    private String password;
    
    private List<Address> addresses = new ArrayList<>();
    
    private List<String> wishlist = new ArrayList<>();
    
    private String role = "USER";
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    private boolean isActive = true;
    
    @Data
    public static class Address {
        private String id;
        private String name;
        private String phone;
        private String pincode;
        private String locality;
        private String address;
        private String city;
        private String state;
        private String landmark;
        private String addressType;
        private boolean isDefault;
    }
}