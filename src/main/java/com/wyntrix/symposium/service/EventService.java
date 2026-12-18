
package com.wyntrix.symposium.service;

import com.wyntrix.symposium.entity.Event;
import com.wyntrix.symposium.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Event saveEvent(Event event) {
        return eventRepository.save(event);
    }


public Event updateEvent(Long id, Event updatedEvent) {

    Event existingEvent = eventRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Event not found"));

    existingEvent.setEventName(updatedEvent.getEventName());
    existingEvent.setDescription(updatedEvent.getDescription());
    existingEvent.setEventDate(updatedEvent.getEventDate());
    existingEvent.setRegistrationDeadline(updatedEvent.getRegistrationDeadline());
    existingEvent.setVenue(updatedEvent.getVenue());
    existingEvent.setCapacity(updatedEvent.getCapacity());

    return eventRepository.save(existingEvent);
}


    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }
}
