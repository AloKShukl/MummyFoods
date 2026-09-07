package com.mummyfoods.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration) throws Exception {

        return configuration.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            // Disable CSRF because we are using JWT
            .csrf(csrf -> csrf.disable())

            // Enable CORS
            .cors(cors -> {})

            // Stateless JWT session
            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // =========================
                // PUBLIC AUTH APIs
                // =========================
                .requestMatchers(
                    "/api/v1/auth/**",
                    "/api/v1/health"
                ).permitAll()


                // =========================
                // SWAGGER
                // =========================
                .requestMatchers(
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**"
                ).permitAll()


                // =========================
                // STATIC FILES
                // =========================
                .requestMatchers(
                    "/payment.html",
                    "/static/**",
                    "/images/**",
                    "/css/**",
                    "/js/**",
                    "/favicon.ico"
                ).permitAll()


                // =========================
                // PUBLIC RESTAURANTS
                // Home page / Restaurants page
                // =========================
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/v1/restaurants",
                    "/api/v1/restaurants/**"
                ).permitAll()


                // =========================
                // PUBLIC CATEGORIES
                // =========================
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/v1/categories",
                    "/api/v1/categories/**"
                ).permitAll()


                // =========================
                // PUBLIC FOOD ITEMS
                // =========================
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/v1/food-items",
                    "/api/v1/food-items/**"
                ).permitAll()


                // =========================
                // ADMIN RESTAURANT ACTIONS
                // =========================
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/v1/restaurants",
                    "/api/v1/restaurants/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/v1/restaurants",
                    "/api/v1/restaurants/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/v1/restaurants",
                    "/api/v1/restaurants/**"
                ).hasRole("ADMIN")


                // =========================
                // ADMIN APIs
                // =========================
                .requestMatchers(
                    "/api/v1/admin/**"
                ).hasRole("ADMIN")


                // =========================
                // EVERYTHING ELSE
                // =========================
                .anyRequest().authenticated()
            )

            // JWT filter
            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}