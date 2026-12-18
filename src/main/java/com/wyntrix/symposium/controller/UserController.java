
package com.wyntrix.symposium.controller;

import com.wyntrix.symposium.entity.User;
import com.wyntrix.symposium.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PostMapping("/login")
public User loginUser(@RequestBody Map<String, String> loginData) {

    String email = loginData.get("email");
    String password = loginData.get("password");

    return userService.loginUser(email, password);
}
}
