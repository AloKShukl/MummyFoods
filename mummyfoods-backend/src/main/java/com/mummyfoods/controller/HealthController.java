package com.mummyfoods.controller;

import java.time.LocalDateTime;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mummyfoods.common.ApiResponse;
import com.mummyfoods.constants.ApiConstants;
import com.mummyfoods.exception.ResourceNotFoundException;

@RestController
public class HealthController {

    @GetMapping("/api/v1/health")
    public ApiResponse<String> healthCheck() {

        ApiResponse<String> response = new ApiResponse<>();

        response.setSuccess(true);
        response.setMessage(ApiConstants.BACKEND_RUNNING);
        response.setData(ApiConstants.APP_NAME);
        response.setTimestamp(LocalDateTime.now());

        return response;
    }

    @GetMapping("/api/v1/test")
    public String testException() {
        throw new ResourceNotFoundException("Restaurant not found");
    }
}