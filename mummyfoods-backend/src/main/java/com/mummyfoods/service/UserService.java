package com.mummyfoods.service;

import com.mummyfoods.dto.AuthResponse;
import com.mummyfoods.dto.CurrentUserResponse;
import com.mummyfoods.dto.LoginRequest;
import com.mummyfoods.dto.RegisterRequest;
import com.mummyfoods.dto.UpdateProfileRequest;
import com.mummyfoods.dto.ChangePasswordRequest;
import com.mummyfoods.dto.VerifyOtpRequest;
import com.mummyfoods.dto.ForgotPasswordRequest;
import com.mummyfoods.dto.ResetPasswordRequest;

public interface UserService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

    CurrentUserResponse getCurrentUser();

    CurrentUserResponse updateProfile(UpdateProfileRequest request);

    CurrentUserResponse changePassword(ChangePasswordRequest request);

    AuthResponse sendRegistrationOtp(RegisterRequest request);

    AuthResponse verifyRegistrationOtp(VerifyOtpRequest request);

    AuthResponse sendPasswordResetOtp(ForgotPasswordRequest request);

    AuthResponse resetPassword(ResetPasswordRequest request);
}