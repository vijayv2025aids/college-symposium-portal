
package com.wyntrix.symposium.controller;

import com.wyntrix.symposium.entity.Registration;
import com.wyntrix.symposium.service.RegistrationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping
    public Registration registerUser(@RequestBody Map<String, Long> data) {

        Long userId = data.get("userId");
        Long eventId = data.get("eventId");

        return registrationService.registerUser(userId, eventId);
    }

    @GetMapping
    public List<Registration> getAllRegistrations() {
        return registrationService.getAllRegistrations();
    }

    @GetMapping("/user/{userId}")
public List<Registration> getUserRegistrations(@PathVariable Long userId) {
    return registrationService.getUserRegistrations(userId);
}

@GetMapping("/event/{eventId}")
public List<Registration> getEventRegistrations(@PathVariable Long eventId) {
    return registrationService.getEventRegistrations(eventId);
}

@DeleteMapping("/user/{userId}/event/{eventId}")
public String cancelRegistration(
        @PathVariable Long userId,
        @PathVariable Long eventId) {

    registrationService.cancelRegistration(userId, eventId);
    return "Registration cancelled successfully!";
}

@GetMapping("/event/{eventId}/count")
public long getEventRegistrationCount(@PathVariable Long eventId) {
    return registrationService.getEventRegistrationCount(eventId);
}
}
