package com.theater.booking.service;

import com.theater.booking.model.Booking;
import com.theater.booking.model.Seat;
import com.theater.booking.model.ShowTime;
import com.theater.booking.repository.BookingRepository;
import com.theater.booking.repository.SeatRepository;
import com.theater.booking.repository.ShowTimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Autowired
    private ShowTimeRepository showTimeRepository;

    @Transactional
    public Booking bookTicket(Long showTimeId, Long seatId, String customerName, String customerEmail) {
        ShowTime showTime = showTimeRepository.findById(showTimeId)
                .orElseThrow(() -> new RuntimeException("ShowTime not found"));
        
        Seat seat = seatRepository.findById(seatId)
                .orElseThrow(() -> new RuntimeException("Seat not found"));

        if (seat.getIsBooked()) {
            throw new RuntimeException("Seat already booked");
        }

        seat.setIsBooked(true);
        seatRepository.save(seat);

        Booking booking = new Booking();
        booking.setShowTime(showTime);
        booking.setSeat(seat);
        booking.setCustomerName(customerName);
        booking.setCustomerEmail(customerEmail);
        booking.setBookingDate(LocalDateTime.now());
        booking.setTotalPrice(showTime.getPrice());

        return bookingRepository.save(booking);
    }

    @Transactional
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Seat seat = booking.getSeat();
        seat.setIsBooked(false);
        seatRepository.save(seat);

        bookingRepository.delete(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
