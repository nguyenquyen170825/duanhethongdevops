package com.project.service;

import com.project.dto.DtoLogin;
import com.project.dto.RegisterRequest;
import com.project.entity.User;
import com.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists!");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());

        // Storing password as plain text for now, as requested.
        // In a real application, you MUST hash the password (e.g., BCrypt).
        user.setPassword(request.getPassword());

        user.setRole("USER");
        user.setAccountStatus("ACTIVE");

        return userRepository.save(user);
    }

    public User Login(DtoLogin req) {
        // tim user theo email
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("User khong ton tai.."));
        if (!user.getPassword().equals(req.getPassword())) {
            throw new RuntimeException("sai mat khau roi ");
        }
        return user;
    }
}
