package com.mummyfoods.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.dto.UpdateProfileRequest;
import com.mummyfoods.dto.AuthResponse;
import com.mummyfoods.dto.CurrentUserResponse;
import com.mummyfoods.dto.LoginRequest;
import com.mummyfoods.dto.RegisterRequest;
import com.mummyfoods.dto.ChangePasswordRequest;
import com.mummyfoods.dto.VerifyOtpRequest;
import com.mummyfoods.dto.ForgotPasswordRequest;
import com.mummyfoods.dto.ResetPasswordRequest;
import com.mummyfoods.service.UserService;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @RequestBody RegisterRequest request) {

        return ResponseEntity.ok(
                userService.register(request)
        );
    }

    @PostMapping("/verify-registration-otp")
    public ResponseEntity<AuthResponse> verifyRegistrationOtp(
            @RequestBody VerifyOtpRequest request) {

        return ResponseEntity.ok(
                userService.verifyRegistrationOtp(request)
        );
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {

        return ResponseEntity.ok(
                userService.login(request)
        );
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<AuthResponse> forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        return ResponseEntity.ok(
                userService.sendPasswordResetOtp(request)
        );
    }

    @PostMapping("/reset-password")
    public ResponseEntity<AuthResponse> resetPassword(
            @RequestBody ResetPasswordRequest request) {

        return ResponseEntity.ok(
                userService.resetPassword(request)
        );
    }

    @GetMapping("/me")
    public ResponseEntity<CurrentUserResponse> getCurrentUser() {

        return ResponseEntity.ok(
                userService.getCurrentUser()
        );
    }

    @PutMapping("/profile")
    public ResponseEntity<CurrentUserResponse> updateProfile(
            @RequestBody UpdateProfileRequest request) {

        return ResponseEntity.ok(
                userService.updateProfile(request)
        );
    }

    @PutMapping("/change-password")
    public ResponseEntity<CurrentUserResponse> changePassword(
            @RequestBody ChangePasswordRequest request) {

        return ResponseEntity.ok(
                userService.changePassword(request)
        );
    }
}