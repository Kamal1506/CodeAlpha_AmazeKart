package com.amazekart.service;

import com.amazekart.model.Product;
import com.amazekart.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public Page<Product> getProducts(Pageable pageable) {
        return productRepository.findAll(pageable);
    }
    
    public Product getProductById(String id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
    
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }
    
    public Page<Product> getProductsByCategory(String category, Pageable pageable) {
        return productRepository.findByCategoryContainingIgnoreCase(category, pageable);
    }
    
    public List<Product> getTrendingProducts() {
        return productRepository.findByIsTrendingTrue();
    }
    
    public List<Product> searchProducts(String keyword) {
        return productRepository.findByTitleContainingIgnoreCase(keyword);
    }
    
    public Product createProduct(Product product) {
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        product.setFinalPrice(calculateFinalPrice(product.getPrice(), product.getDiscount()));
        return productRepository.save(product);
    }
    
    public Product updateProduct(String id, Product productDetails) {
        Product product = getProductById(id);
        
        product.setTitle(productDetails.getTitle());
        product.setDescription(productDetails.getDescription());
        product.setCategory(productDetails.getCategory());
        product.setPrice(productDetails.getPrice());
        product.setDiscount(productDetails.getDiscount());
        product.setFinalPrice(calculateFinalPrice(productDetails.getPrice(), productDetails.getDiscount()));
        product.setImages(productDetails.getImages());
        product.setStock(productDetails.getStock());
        product.setSeller(productDetails.getSeller());
        product.setUpdatedAt(LocalDateTime.now());
        
        return productRepository.save(product);
    }
    
    public void deleteProduct(String id) {
        productRepository.deleteById(id);
    }
    
    private double calculateFinalPrice(double price, double discount) {
        return price - (price * discount / 100);
    }
    
    public void createDummyProducts() {
        // Create 500 dummy products
        String[] categories = {"Women Ethnic", "Western Wear", "Men Clothing", "Electronics", "Home", "Beauty"};
        String[] subCategories = {"Sarees", "Kurtis", "Dresses", "Shirts", "T-Shirts", "Jeans", "Earbuds", "Smart watches", "Kitchen tools", "Decor", "Makeup kits", "Skincare"};
        String[] sellers = {"FashionHub", "TrendyStore", "ElecWorld", "HomeDecor", "BeautyGlow"};
        
        for (int i = 1; i <= 500; i++) {
            Product product = new Product();
            product.setTitle("Product " + i + " - " + subCategories[i % subCategories.length]);
            product.setDescription("This is a dummy product description for product " + i);
            product.setCategory(categories[i % categories.length]);
            product.setSubCategory(subCategories[i % subCategories.length]);
            product.setPrice(500 + (i * 10));
            product.setDiscount(10 + (i % 40));
            product.setFinalPrice(calculateFinalPrice(product.getPrice(), product.getDiscount()));
            product.setImages(List.of("product" + i + ".jpg"));
            product.setRating(3.5 + (i % 15) / 10.0);
            product.setTotalRatings(100 + i);
            product.setStock(50 + i);
            product.setSeller(sellers[i % sellers.length]);
            product.setBrand("Brand " + (i % 20));
            product.setTrending(i % 10 == 0);
            product.setFeatured(i % 8 == 0);
            product.setCreatedAt(LocalDateTime.now());
            product.setUpdatedAt(LocalDateTime.now());
            
            productRepository.save(product);
        }
    }
}
