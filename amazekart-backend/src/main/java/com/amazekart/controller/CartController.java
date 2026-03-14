package com.amazekart.controller;

import com.amazekart.dto.ApiResponse;
import com.amazekart.model.Cart;
import com.amazekart.repository.UserRepository;
import com.amazekart.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {
    
    @Autowired
    private CartService cartService;

    @Autowired
    private UserRepository userRepository;
    
    private String getCurrentUserId() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String email = userDetails.getUsername();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"))
                .getId();
    }
    
    @GetMapping
    public ResponseEntity<?> getCart() {
        String userId = getCurrentUserId();
        Cart cart = cartService.getCartByUserId(userId);
        return ResponseEntity.ok(new ApiResponse(true, "Cart fetched", cart));
    }
    
    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody Map<String, Object> request) {
        try {
            String userId = getCurrentUserId();
            String productId = (String) request.get("productId");
            int quantity = (int) request.get("quantity");
            String size = (String) request.getOrDefault("size", "");
            String color = (String) request.getOrDefault("color", "");
            
            Cart cart = cartService.addToCart(userId, productId, quantity, size, color);
            return ResponseEntity.ok(new ApiResponse(true, "Item added to cart", cart));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }
    
    @PutMapping("/update")
    public ResponseEntity<?> updateCartItem(@RequestBody Map<String, Object> request) {
        try {
            String userId = getCurrentUserId();
            String productId = (String) request.get("productId");
            int quantity = (int) request.get("quantity");
            
            Cart cart = cartService.updateCartItem(userId, productId, quantity);
            return ResponseEntity.ok(new ApiResponse(true, "Cart updated", cart));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }
    
    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<?> removeFromCart(@PathVariable String productId) {
        try {
            String userId = getCurrentUserId();
            Cart cart = cartService.removeFromCart(userId, productId);
            return ResponseEntity.ok(new ApiResponse(true, "Item removed from cart", cart));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart() {
        try {
            String userId = getCurrentUserId();
            cartService.clearCart(userId);
            return ResponseEntity.ok(new ApiResponse(true, "Cart cleared", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, e.getMessage(), null));
        }
    }
}
