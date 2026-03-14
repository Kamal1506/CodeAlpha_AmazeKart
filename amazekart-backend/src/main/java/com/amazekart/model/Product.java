package com.amazekart.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    
    private String title;
    
    private String description;
    
    private String category;
    
    private String subCategory;
    
    private double price;
    
    private double discount;
    
    private double finalPrice;
    
    private List<String> images = new ArrayList<>();
    
    private double rating;
    
    private int totalRatings;
    
    private int stock;
    
    private String seller;
    
    private String brand;
    
    private List<String> sizes = new ArrayList<>();
    
    private List<String> colors = new ArrayList<>();
    
    private String gender; // MEN, WOMEN, UNISEX
    
    private boolean isTrending;
    
    private boolean isFeatured;
    
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
}