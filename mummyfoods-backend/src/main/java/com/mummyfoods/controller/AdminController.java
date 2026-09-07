package com.mummyfoods.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mummyfoods.entity.User;
import com.mummyfoods.repository.FoodItemRepository;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.repository.UserRepository;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final FoodItemRepository foodItemRepository;

    public AdminController(
            UserRepository userRepository,
            OrderRepository orderRepository,
            FoodItemRepository foodItemRepository) {

        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.foodItemRepository = foodItemRepository;
    }

    // =========================================================
    // ADMIN DASHBOARD
    // =========================================================

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {

        long totalUsers = userRepository.count();
        long totalOrders = orderRepository.count();
        long totalFoodItems = foodItemRepository.count();

        return ResponseEntity.ok(
                new AdminDashboardResponse(
                        totalUsers,
                        totalOrders,
                        totalFoodItems
                )
        );
    }

    // =========================================================
    // GET ALL USERS
    // =========================================================

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {

        List<User> users =
                userRepository.findAllByOrderByCreatedAtDesc();

        List<AdminUserResponse> responseList = new ArrayList<>();

        for (User user : users) {

            AdminUserResponse response = new AdminUserResponse();

            response.setId(user.getId());
            response.setFullName(user.getFullName());
            response.setEmail(user.getEmail());
            response.setPhone(user.getPhone());
            response.setRole(user.getRole());
            response.setEnabled(user.getEnabled());
            response.setCreatedAt(user.getCreatedAt());
            response.setUpdatedAt(user.getUpdatedAt());

            responseList.add(response);
        }

        return ResponseEntity.ok(responseList);
    }

    // =========================================================
    // ENABLE / DISABLE USER
    // =========================================================

    @PutMapping("/users/{userId}/status")
    public ResponseEntity<?> updateUserStatus(
            @PathVariable Long userId,
            @RequestParam Boolean enabled) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found with id: " + userId)
                );

        user.setEnabled(enabled);

        User updatedUser = userRepository.save(user);

        AdminUserResponse response = new AdminUserResponse();

        response.setId(updatedUser.getId());
        response.setFullName(updatedUser.getFullName());
        response.setEmail(updatedUser.getEmail());
        response.setPhone(updatedUser.getPhone());
        response.setRole(updatedUser.getRole());
        response.setEnabled(updatedUser.getEnabled());
        response.setCreatedAt(updatedUser.getCreatedAt());
        response.setUpdatedAt(updatedUser.getUpdatedAt());

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // DASHBOARD RESPONSE
    // =========================================================

    public static class AdminDashboardResponse {

        private long totalUsers;
        private long totalOrders;
        private long totalFoodItems;

        public AdminDashboardResponse(
                long totalUsers,
                long totalOrders,
                long totalFoodItems) {

            this.totalUsers = totalUsers;
            this.totalOrders = totalOrders;
            this.totalFoodItems = totalFoodItems;
        }

        public long getTotalUsers() {
            return totalUsers;
        }

        public long getTotalOrders() {
            return totalOrders;
        }

        public long getTotalFoodItems() {
            return totalFoodItems;
        }
    }

    // =========================================================
    // ADMIN USER RESPONSE
    // =========================================================

    public static class AdminUserResponse {

        private Long id;
        private String fullName;
        private String email;
        private String phone;
        private com.mummyfoods.entity.Role role;
        private Boolean enabled;
        private java.time.LocalDateTime createdAt;
        private java.time.LocalDateTime updatedAt;

        public AdminUserResponse() {
        }

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getFullName() {
            return fullName;
        }

        public void setFullName(String fullName) {
            this.fullName = fullName;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPhone() {
            return phone;
        }

        public void setPhone(String phone) {
            this.phone = phone;
        }

        public com.mummyfoods.entity.Role getRole() {
            return role;
        }

        public void setRole(com.mummyfoods.entity.Role role) {
            this.role = role;
        }

        public Boolean getEnabled() {
            return enabled;
        }

        public void setEnabled(Boolean enabled) {
            this.enabled = enabled;
        }

        public java.time.LocalDateTime getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(java.time.LocalDateTime createdAt) {
            this.createdAt = createdAt;
        }

        public java.time.LocalDateTime getUpdatedAt() {
            return updatedAt;
        }

        public void setUpdatedAt(java.time.LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
        }
    }
}