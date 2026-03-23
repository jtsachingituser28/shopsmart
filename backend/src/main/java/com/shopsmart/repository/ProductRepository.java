package com.shopsmart.repository;

import com.shopsmart.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Filter by category name
    Page<Product> findByCategory_Name(String categoryName, Pageable pageable);

    // Search by name keyword
    Page<Product> findByNameContainingIgnoreCase(String keyword, Pageable pageable);

    // Filter by category + search
    Page<Product> findByCategory_NameAndNameContainingIgnoreCase(
        String categoryName, String keyword, Pageable pageable);

    // Filter by price range
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :min AND :max")
    Page<Product> findByPriceBetween(@Param("min") Double min,
                                     @Param("max") Double max,
                                     Pageable pageable);

    // Filter by category + price range
    @Query("SELECT p FROM Product p WHERE p.category.name = :cat AND p.price BETWEEN :min AND :max")
    Page<Product> findByCategoryAndPriceRange(@Param("cat") String category,
                                               @Param("min") Double min,
                                               @Param("max") Double max,
                                               Pageable pageable);
}
