package com.mummyfoods.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mummyfoods.entity.WishlistItem;

@Repository
public interface WishlistRepository
        extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByUserId(Long userId);

    Optional<WishlistItem> findByUserIdAndFoodItemId(
            Long userId,
            Long foodItemId
    );

    boolean existsByUserIdAndFoodItemId(
            Long userId,
            Long foodItemId
    );
}