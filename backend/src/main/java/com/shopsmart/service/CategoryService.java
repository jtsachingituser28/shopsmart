package com.shopsmart.service;

import com.shopsmart.model.Category;
import com.shopsmart.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepo;

    public List<String> getAllCategoryNames() {
        return categoryRepo.findAll()
                .stream()
                .map(Category::getName)
                .collect(Collectors.toList());
    }
}
