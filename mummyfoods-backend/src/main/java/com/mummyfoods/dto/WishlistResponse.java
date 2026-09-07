package com.mummyfoods.dto;

import java.math.BigDecimal;

public class WishlistResponse {

    private Long id;
    private Long foodItemId;
    private String name;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private Double rating;
    private String imageUrl;
    private String restaurantName;

    public WishlistResponse() {
    }

    public WishlistResponse(
            Long id,
            Long foodItemId,
            String name,
            BigDecimal price,
            BigDecimal discountPrice,
            Double rating,
            String imageUrl,
            String restaurantName) {

        this.id = id;
        this.foodItemId = foodItemId;
        this.name = name;
        this.price = price;
        this.discountPrice = discountPrice;
        this.rating = rating;
        this.imageUrl = imageUrl;
        this.restaurantName = restaurantName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getFoodItemId() {
        return foodItemId;
    }

    public void setFoodItemId(Long foodItemId) {
        this.foodItemId = foodItemId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public BigDecimal getDiscountPrice() {
        return discountPrice;
    }

    public void setDiscountPrice(BigDecimal discountPrice) {
        this.discountPrice = discountPrice;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getRestaurantName() {
        return restaurantName;
    }

    public void setRestaurantName(String restaurantName) {
        this.restaurantName = restaurantName;
    }
}