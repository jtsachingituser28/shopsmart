package com.shopsmart.config;

import com.shopsmart.model.*;
import com.shopsmart.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepo;
    private final ProductRepository  productRepo;
    private final ReviewRepository   reviewRepo;

    @Override
    public void run(String... args) {
        // Only seed if empty
        if (categoryRepo.count() > 0) return;

        // ── Categories ────────────────────────────────────────────────────────
        Category tops      = categoryRepo.save(Category.builder().name("Tops").build());
        Category dresses   = categoryRepo.save(Category.builder().name("Dresses").build());
        Category bottoms   = categoryRepo.save(Category.builder().name("Bottoms").build());
        Category outerwear = categoryRepo.save(Category.builder().name("Outerwear").build());
        Category ethnic    = categoryRepo.save(Category.builder().name("Ethnic").build());

        // ── Products ──────────────────────────────────────────────────────────
        List<Product> products = productRepo.saveAll(List.of(
            Product.builder().name("Linen Blazer").description("A beautifully crafted linen blazer for the modern wardrobe. Perfect for formal and casual occasions. Made from 100% premium linen.").price(4299.0).stock(10).category(tops).build(),
            Product.builder().name("Silk Midi Dress").description("Elegant silk midi dress with a flowy silhouette. Perfect for evening events and special occasions. Available in multiple colors.").price(5999.0).stock(3).category(dresses).build(),
            Product.builder().name("Cotton Chinos").description("Classic cotton chinos with a tailored fit. Versatile and comfortable for everyday wear. Features a straight leg cut.").price(2499.0).stock(8).category(bottoms).build(),
            Product.builder().name("Cashmere Sweater").description("Luxuriously soft cashmere sweater for the cooler months. Timeless ribbed design with a relaxed fit.").price(7499.0).stock(5).category(tops).build(),
            Product.builder().name("Denim Jacket").description("Classic denim jacket with a modern cut. A wardrobe staple that pairs well with anything.").price(3799.0).stock(7).category(outerwear).build(),
            Product.builder().name("Floral Kurta").description("Beautiful handcrafted floral kurta with intricate embroidery. A celebration of traditional Indian craftsmanship.").price(1899.0).stock(12).category(ethnic).build(),
            Product.builder().name("Pleated Trousers").description("Sophisticated pleated trousers with a high-waist cut. Perfect for formal and semi-formal occasions.").price(2999.0).stock(6).category(bottoms).build(),
            Product.builder().name("Polo Shirt").description("Classic polo shirt in breathable cotton pique. A timeless essential for every wardrobe.").price(1599.0).stock(15).category(tops).build(),
            Product.builder().name("Maxi Skirt").description("Flowy maxi skirt in lightweight fabric. Perfect for warm weather and effortless styling.").price(2199.0).stock(9).category(dresses).build(),
            Product.builder().name("Trench Coat").description("Timeless trench coat in water-resistant fabric. A sophisticated layering piece for all seasons.").price(8999.0).stock(4).category(outerwear).build(),
            Product.builder().name("Crop Top").description("Trendy crop top in stretch cotton. Pairs perfectly with high-waist bottoms for an on-trend look.").price(999.0).stock(20).category(tops).build(),
            Product.builder().name("Formal Suit").description("Premium wool-blend formal suit with a sharp silhouette. Includes tailored jacket and matching trousers.").price(12999.0).stock(3).category(outerwear).build()
        ));

        // ── Reviews ───────────────────────────────────────────────────────────
        reviewRepo.saveAll(List.of(
            Review.builder().userName("Priya S.").rating(5).comment("Absolutely love this! Perfect fit and great quality.").product(products.get(0)).build(),
            Review.builder().userName("Arjun M.").rating(4).comment("Great product, fast delivery. Would recommend!").product(products.get(0)).build(),
            Review.builder().userName("Kavya R.").rating(5).comment("The silk dress is stunning! Got so many compliments.").product(products.get(1)).build(),
            Review.builder().userName("Rahul K.").rating(4).comment("Good quality, matches the description perfectly.").product(products.get(1)).build(),
            Review.builder().userName("Sneha T.").rating(5).comment("Best cashmere sweater I've ever owned. Worth every rupee!").product(products.get(3)).build(),
            Review.builder().userName("Vikram P.").rating(4).comment("Warm, soft, and stylish. Great winter buy.").product(products.get(3)).build()
        ));

        System.out.println("[ShopSmart] ✅ Database seeded with " + products.size() + " products.");
    }
}
