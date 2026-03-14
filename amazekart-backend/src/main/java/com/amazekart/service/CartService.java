package com.amazekart.service;

import com.amazekart.model.Cart;
import com.amazekart.model.Product;
import com.amazekart.repository.CartRepository;
import com.amazekart.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CartService {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    public Cart getCartByUserId(String userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUserId(userId);
                    return cartRepository.save(newCart);
                });
    }
    
    public Cart addToCart(String userId, String productId, int quantity, String size, String color) {
        Cart cart = getCartByUserId(userId);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        // Check if product already in cart
        Cart.CartItem existingItem = cart.getItems().stream()
                .filter(item -> item.getProductId().equals(productId))
                .findFirst()
                .orElse(null);
        
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + quantity);
            existingItem.setTotalPrice(existingItem.getPrice() * existingItem.getQuantity());
        } else {
            Cart.CartItem newItem = new Cart.CartItem();
            newItem.setProductId(productId);
            newItem.setProductTitle(product.getTitle());
            newItem.setProductImage(product.getImages().get(0));
            newItem.setPrice(product.getFinalPrice());
            newItem.setQuantity(quantity);
            newItem.setTotalPrice(product.getFinalPrice() * quantity);
            newItem.setSize(size);
            newItem.setColor(color);
            cart.getItems().add(newItem);
        }
        
        // Update total price
        double total = cart.getItems().stream()
                .mapToDouble(Cart.CartItem::getTotalPrice)
                .sum();
        cart.setTotalPrice(total);
        
        return cartRepository.save(cart);
    }
    
    public Cart updateCartItem(String userId, String productId, int quantity) {
        Cart cart = getCartByUserId(userId);
        
        cart.getItems().stream()
                .filter(item -> item.getProductId().equals(productId))
                .findFirst()
                .ifPresent(item -> {
                    item.setQuantity(quantity);
                    item.setTotalPrice(item.getPrice() * quantity);
                });
        
        // Update total price
        double total = cart.getItems().stream()
                .mapToDouble(Cart.CartItem::getTotalPrice)
                .sum();
        cart.setTotalPrice(total);
        
        return cartRepository.save(cart);
    }
    
    public Cart removeFromCart(String userId, String productId) {
        Cart cart = getCartByUserId(userId);
        cart.getItems().removeIf(item -> item.getProductId().equals(productId));
        
        // Update total price
        double total = cart.getItems().stream()
                .mapToDouble(Cart.CartItem::getTotalPrice)
                .sum();
        cart.setTotalPrice(total);
        
        return cartRepository.save(cart);
    }
    
    public void clearCart(String userId) {
        Cart cart = getCartByUserId(userId);
        cart.getItems().clear();
        cart.setTotalPrice(0);
        cartRepository.save(cart);
    }
}