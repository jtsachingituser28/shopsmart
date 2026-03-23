package com.shopsmart.dto;

import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ProductDTO {
    private Long    id;
    private String  name;
    private String  description;
    private Double  price;
    private Integer stock;
    private String  imageUrl;
    private String  category;
    private Double  averageRating;
    private Integer reviewCount;
}
