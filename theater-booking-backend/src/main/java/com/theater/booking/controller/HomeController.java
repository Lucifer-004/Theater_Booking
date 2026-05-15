package com.theater.booking.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {
    @GetMapping("/")
    public String home() {
        return "Theater Booking Backend is running! Please use the frontend at http://localhost:5175 to book tickets.";
    }
}
