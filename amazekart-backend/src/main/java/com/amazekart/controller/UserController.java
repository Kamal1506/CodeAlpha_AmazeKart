package com.amazekart.controller;

import com.amazekart.dto.ApiResponse;
import com.amazekart.model.Product;
import com.amazekart.model.User;
import com.amazekart.repository.ProductRepository;
import com.amazekart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    private User getCurrentUser() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String email = userDetails.getUsername();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me() {
        User user = getCurrentUser();
        return ResponseEntity.ok(new ApiResponse(true, "User fetched", Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole()
        )));
    }

    @GetMapping("/wishlist")
    public ResponseEntity<?> getWishlist() {
        User user = getCurrentUser();
        List<Product> products = productRepository.findAllById(user.getWishlist());
        return ResponseEntity.ok(new ApiResponse(true, "Wishlist fetched", products));
    }

    @PostMapping("/wishlist/add")
    public ResponseEntity<?> addToWishlist(@RequestBody Map<String, String> request) {
        String productId = request.get("productId");
        if (productId == null || productId.isBlank()) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, "productId is required", null));
        }

        User user = getCurrentUser();
        if (!user.getWishlist().contains(productId)) {
            user.getWishlist().add(productId);
            userRepository.save(user);
        }

        List<Product> products = productRepository.findAllById(user.getWishlist());
        return ResponseEntity.ok(new ApiResponse(true, "Added to wishlist", products));
    }

    @DeleteMapping("/wishlist/remove/{productId}")
    public ResponseEntity<?> removeFromWishlist(@PathVariable String productId) {
        User user = getCurrentUser();
        user.getWishlist().removeIf(id -> id.equals(productId));
        userRepository.save(user);

        List<Product> products = productRepository.findAllById(user.getWishlist());
        return ResponseEntity.ok(new ApiResponse(true, "Removed from wishlist", products));
    }
}

