package com.amazekart.controller;

import com.amazekart.dto.ApiResponse;
import com.amazekart.model.Product;
import com.amazekart.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {
    
    @Autowired
    private ProductService productService;
    
    @GetMapping
    public ResponseEntity<?> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
                Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Product> products = productService.getProducts(pageable);
        return ResponseEntity.ok(new ApiResponse(true, "Products fetched successfully", products));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getProductById(@PathVariable String id) {
        try {
            Product product = productService.getProductById(id);
            return ResponseEntity.ok(new ApiResponse(true, "Product found", product));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<?> getProductsByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        String normalized = category.replace("-", " ").trim();
        Pageable pageable = PageRequest.of(page, size);
        Page<Product> products = productService.getProductsByCategory(normalized, pageable);
        return ResponseEntity.ok(new ApiResponse(true, "Products fetched successfully", products));
    }
    
    @GetMapping("/trending")
    public ResponseEntity<?> getTrendingProducts() {
        List<Product> products = productService.getTrendingProducts();
        return ResponseEntity.ok(new ApiResponse(true, "Trending products fetched", products));
    }
    
    @GetMapping("/search")
    public ResponseEntity<?> searchProducts(@RequestParam String q) {
        List<Product> products = productService.searchProducts(q);
        return ResponseEntity.ok(new ApiResponse(true, "Search results", products));
    }
    
    @PostMapping("/dummy")
    public ResponseEntity<?> createDummyProducts() {
        productService.createDummyProducts();
        return ResponseEntity.ok(new ApiResponse(true, "Dummy products created", null));
    }
}
