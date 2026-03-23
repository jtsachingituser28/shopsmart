package com.shopsmart.service;

import com.shopsmart.dto.ProductDTO;
import com.shopsmart.model.Product;
import com.shopsmart.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepo;

    // ── Map Product → DTO ─────────────────────────────────────────────────────
    private ProductDTO toDTO(Product p) {
        return ProductDTO.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .price(p.getPrice())
                .stock(p.getStock())
                .imageUrl(p.getImageUrl())
                .category(p.getCategory() != null ? p.getCategory().getName() : null)
                .averageRating(p.getAverageRating())
                .reviewCount(p.getReviewCount())
                .build();
    }

    // ── Get all products with filters ─────────────────────────────────────────
    public Page<ProductDTO> getProducts(String category, String search,
                                         Double minPrice, Double maxPrice,
                                         String sort, int page, int size) {

        // Build sort
        Sort sorting = switch (sort == null ? "newest" : sort) {
            case "price_asc"  -> Sort.by("price").ascending();
            case "price_desc" -> Sort.by("price").descending();
            case "rating"     -> Sort.by("id").descending(); // approximate
            default           -> Sort.by("id").descending();
        };

        Pageable pageable = PageRequest.of(page, size, sorting);

        Page<Product> products;

        boolean hasCategory = category != null && !category.isBlank();
        boolean hasSearch   = search   != null && !search.isBlank();
        boolean hasPriceFilter = minPrice != null && maxPrice != null;

        if (hasCategory && hasPriceFilter) {
            products = productRepo.findByCategoryAndPriceRange(category, minPrice, maxPrice, pageable);
        } else if (hasCategory && hasSearch) {
            products = productRepo.findByCategory_NameAndNameContainingIgnoreCase(category, search, pageable);
        } else if (hasCategory) {
            products = productRepo.findByCategory_Name(category, pageable);
        } else if (hasSearch) {
            products = productRepo.findByNameContainingIgnoreCase(search, pageable);
        } else if (hasPriceFilter) {
            products = productRepo.findByPriceBetween(minPrice, maxPrice, pageable);
        } else {
            products = productRepo.findAll(pageable);
        }

        return products.map(this::toDTO);
    }

    // ── Get product by ID ─────────────────────────────────────────────────────
    public ProductDTO getProductById(Long id) {
        return productRepo.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Product not found: " + id));
    }
}
