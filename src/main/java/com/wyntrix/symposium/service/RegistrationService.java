
package com.wyntrix.symposium.service;

import com.wyntrix.symposium.entity.Registration;
import com.wyntrix.symposium.entity.Event;
import com.wyntrix.symposium.repository.RegistrationRepository;
import com.wyntrix.symposium.repository.EventRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final EventRepository eventRepository;

    public RegistrationService(
            RegistrationRepository registrationRepository,
            EventRepository eventRepository) {

        this.registrationRepository = registrationRepository;
        this.eventRepository = eventRepository;
    }

    public Registration registerUser(Long userId, Long eventId) {

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found!"));

        if (event.getRegistrationDeadline() != null &&
                LocalDate.now().isAfter(event.getRegistrationDeadline())) {
            throw new RuntimeException("Registration deadline has passed!");
        }

        if (registrationRepository.existsByUserIdAndEventId(userId, eventId)) {
            throw new RuntimeException("User already registered for this event!");
        }

        long registeredCount = registrationRepository.countByEventId(eventId);

        if (registeredCount >= event.getCapacity()) {
            throw new RuntimeException("Event registration capacity is full!");
}

        Registration registration = new Registration();

        registration.setUserId(userId);
        registration.setEventId(eventId);
        registration.setRegistrationDate(LocalDate.now());

        return registrationRepository.save(registration);
    }

    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    public List<Registration> getUserRegistrations(Long userId) {
    return registrationRepository.findByUserId(userId);

}

public List<Registration> getEventRegistrations(Long eventId) {
    return registrationRepository.findByEventId(eventId);
}

public long getEventRegistrationCount(Long eventId) {
    return registrationRepository.countByEventId(eventId);
}

public void cancelRegistration(Long userId, Long eventId) {

    if (!registrationRepository.existsByUserIdAndEventId(userId, eventId)) {
        throw new RuntimeException("Registration not found!");
    }

    registrationRepository.deleteByUserIdAndEventId(userId, eventId);
}
}
