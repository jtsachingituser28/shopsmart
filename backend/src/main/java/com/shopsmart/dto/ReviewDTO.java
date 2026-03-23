package com.shopsmart.dto;

import lombok.*;
import java.time.LocalDate;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ReviewDTO {
    private Long      id;
    private String    userName;
    private Integer   rating;
    private String    comment;
    private LocalDate createdAt;
}
