package com.theater.booking.controller;

import com.theater.booking.model.Booking;
import com.theater.booking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public Booking bookTicket(@RequestBody com.theater.booking.dto.BookingRequest request) {
        try {
            return bookingService.bookTicket(
                request.getShowTimeId(), 
                request.getSeatId(), 
                request.getCustomerName(), 
                request.getCustomerEmail()
            );
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Error booking ticket: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public void cancelBooking(@PathVariable Long id) {
        bookingService.cancelBooking(id);
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }
}
