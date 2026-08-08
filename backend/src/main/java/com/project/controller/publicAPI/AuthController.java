package com.project.controller.publicAPI;

import com.project.dto.DtoLogin;
import com.project.dto.RegisterRequest;
import com.project.entity.User;
import com.project.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
// bắt đầu bằng tiền tố api/auth.
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    // tạo sẵn UserService userService =new UserService() cho dễ đọc)
    private UserService userService;
    // thêm hậu tố cho api vd /api/auth/register nếu gọi /register là sẽ lỗi
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody DtoLogin request) {
        try {
            User loggedInUser = userService.Login(request);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");
            response.put("userId", loggedInUser.getUserId());
            response.put("email", loggedInUser.getEmail());
            response.put("fullName", loggedInUser.getFullName());
            response.put("role", loggedInUser.getRole());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        try {
            User savedUser = userService.registerUser(request);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "User registered successfully");
            response.put("userId", savedUser.getUserId());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}
