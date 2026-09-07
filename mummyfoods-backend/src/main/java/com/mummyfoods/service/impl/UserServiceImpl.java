package com.mummyfoods.service.impl;

import java.time.LocalDateTime;
import java.util.Random;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.mummyfoods.dto.AuthResponse;
import com.mummyfoods.dto.ChangePasswordRequest;
import com.mummyfoods.dto.CurrentUserResponse;
import com.mummyfoods.dto.ForgotPasswordRequest;
import com.mummyfoods.dto.LoginRequest;
import com.mummyfoods.dto.RegisterRequest;
import com.mummyfoods.dto.ResetPasswordRequest;
import com.mummyfoods.dto.UpdateProfileRequest;
import com.mummyfoods.dto.VerifyOtpRequest;
import com.mummyfoods.entity.PendingRegistration;
import com.mummyfoods.entity.PasswordResetOtp;
import com.mummyfoods.entity.Role;
import com.mummyfoods.entity.User;
import com.mummyfoods.repository.PasswordResetOtpRepository;
import com.mummyfoods.repository.PendingRegistrationRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.security.JwtService;
import com.mummyfoods.service.EmailService;
import com.mummyfoods.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final PendingRegistrationRepository pendingRegistrationRepository;
    private final PasswordResetOtpRepository passwordResetOtpRepository;
    private final EmailService emailService;

    public UserServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            PendingRegistrationRepository pendingRegistrationRepository,
            PasswordResetOtpRepository passwordResetOtpRepository,
            EmailService emailService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.pendingRegistrationRepository = pendingRegistrationRepository;
        this.passwordResetOtpRepository = passwordResetOtpRepository;
        this.emailService = emailService;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new RuntimeException("Phone already exists");
        }

        String otp = generateOtp();

        PendingRegistration pending = pendingRegistrationRepository
                .findByEmail(request.getEmail())
                .orElse(new PendingRegistration());

        pending.setEmail(request.getEmail());
        pending.setFullName(request.getFullName());
        pending.setPhone(request.getPhone());
        pending.setPassword(passwordEncoder.encode(request.getPassword()));
        pending.setOtpHash(passwordEncoder.encode(otp));
        pending.setOtpExpiresAt(LocalDateTime.now().plusMinutes(10));
        pending.setCreatedAt(LocalDateTime.now());

        pendingRegistrationRepository.save(pending);

        emailService.sendRegistrationOtp(
                request.getEmail(),
                request.getFullName(),
                otp
        );

        return new AuthResponse(
                "OTP sent to your email. Please verify your email.",
                null
        );
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid Password");
        }

        String token = jwtService.generateToken(user.getEmail());

        return new AuthResponse(
                "Login Successful",
                token
        );
    }

    @Override
    public AuthResponse verifyRegistrationOtp(VerifyOtpRequest request) {

        PendingRegistration pending = pendingRegistrationRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Registration OTP not found"));

        if (pending.getOtpExpiresAt().isBefore(LocalDateTime.now())) {
            pendingRegistrationRepository.deleteByEmail(request.getEmail());
            throw new RuntimeException("OTP has expired. Please register again.");
        }

        if (!passwordEncoder.matches(
                request.getOtp(),
                pending.getOtpHash())) {

            throw new RuntimeException("Invalid OTP");
        }

        if (userRepository.existsByEmail(pending.getEmail())) {
            pendingRegistrationRepository.deleteByEmail(request.getEmail());
            throw new RuntimeException("Email already exists");
        }

        if (userRepository.existsByPhone(pending.getPhone())) {
            pendingRegistrationRepository.deleteByEmail(request.getEmail());
            throw new RuntimeException("Phone already exists");
        }

        User user = new User();

        user.setFullName(pending.getFullName());
        user.setEmail(pending.getEmail());
        user.setPhone(pending.getPhone());
        user.setPassword(pending.getPassword());
        user.setRole(Role.USER);
        user.setEnabled(true);

        userRepository.save(user);

        pendingRegistrationRepository.deleteByEmail(request.getEmail());

        return new AuthResponse(
                "Email verified and account created successfully",
                null
        );
    }

    @Override
    public AuthResponse sendRegistrationOtp(RegisterRequest request) {

        return register(request);
    }

    @Override
    public AuthResponse sendPasswordResetOtp(
            ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Email not registered"));

        String otp = generateOtp();

        PasswordResetOtp resetOtp = passwordResetOtpRepository
                .findByEmail(request.getEmail())
                .orElse(new PasswordResetOtp());

        resetOtp.setEmail(user.getEmail());
        resetOtp.setOtpHash(passwordEncoder.encode(otp));
        resetOtp.setOtpExpiresAt(LocalDateTime.now().plusMinutes(10));
        resetOtp.setCreatedAt(LocalDateTime.now());

        passwordResetOtpRepository.save(resetOtp);

        emailService.sendPasswordResetOtp(
                user.getEmail(),
                user.getFullName(),
                otp
        );

        return new AuthResponse(
                "Password reset OTP sent to your email.",
                null
        );
    }

    @Override
    public AuthResponse resetPassword(
            ResetPasswordRequest request) {

        PasswordResetOtp resetOtp = passwordResetOtpRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Password reset OTP not found"));

        if (resetOtp.getOtpExpiresAt().isBefore(LocalDateTime.now())) {
            passwordResetOtpRepository.deleteByEmail(request.getEmail());
            throw new RuntimeException(
                    "OTP has expired. Please request a new OTP.");
        }

        if (!passwordEncoder.matches(
                request.getOtp(),
                resetOtp.getOtpHash())) {

            throw new RuntimeException("Invalid OTP");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (request.getNewPassword() == null
                || request.getNewPassword().isBlank()) {

            throw new RuntimeException("New password cannot be empty");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);

        passwordResetOtpRepository.deleteByEmail(request.getEmail());

        return new AuthResponse(
                "Password reset successfully. Please login.",
                null
        );
    }

    @Override
    public CurrentUserResponse getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return new CurrentUserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );
    }

    @Override
    public CurrentUserResponse updateProfile(
            UpdateProfileRequest request) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setFullName(request.getFullName());

        if (!user.getPhone().equals(request.getPhone())
                && userRepository.existsByPhone(request.getPhone())) {

            throw new RuntimeException("Phone already exists");
        }

        user.setPhone(request.getPhone());

        userRepository.save(user);

        return new CurrentUserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );
    }

    @Override
    public CurrentUserResponse changePassword(
            ChangePasswordRequest request) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Current Password is incorrect");
        }

        if (!request.getNewPassword().equals(
                request.getConfirmPassword())) {

            throw new RuntimeException(
                    "New Password and Confirm Password do not match");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);

        return new CurrentUserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );
    }

    private String generateOtp() {
        return String.format(
                "%06d",
                new Random().nextInt(1000000)
        );
    }
}