package com.amazekart.repository;

import com.amazekart.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByCategory(String category);
    Page<Product> findByCategory(String category, Pageable pageable);
    Page<Product> findByCategoryContainingIgnoreCase(String category, Pageable pageable);
    List<Product> findByIsTrendingTrue();
    List<Product> findByTitleContainingIgnoreCase(String keyword);
    Page<Product> findByPriceBetween(double min, double max, Pageable pageable);
    List<Product> findBySeller(String seller);
}
