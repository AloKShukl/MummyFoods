package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.RestaurantRequest;
import com.mummyfoods.dto.RestaurantResponse;

public interface RestaurantService {

    RestaurantResponse createRestaurant(RestaurantRequest request);

    List<RestaurantResponse> getAllRestaurants();

    RestaurantResponse getRestaurantById(Long id);

    RestaurantResponse updateRestaurant(Long id, RestaurantRequest request);

    void deleteRestaurant(Long id);
    
    RestaurantResponse toggleRestaurantStatus(Long id);
}