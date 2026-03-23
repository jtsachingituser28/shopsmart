package com.shopsmart.service;

import com.shopsmart.dto.ReviewDTO;
import com.shopsmart.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepo;

    public List<ReviewDTO> getReviewsByProduct(Long productId) {
        return reviewRepo.findByProduct_Id(productId)
                .stream()
                .map(r -> ReviewDTO.builder()
                        .id(r.getId())
                        .userName(r.getUserName())
                        .rating(r.getRating())
                        .comment(r.getComment())
                        .createdAt(r.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
    }
}
