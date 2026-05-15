package com.theater.booking.config;

import com.theater.booking.model.Movie;
import com.theater.booking.model.Seat;
import com.theater.booking.model.ShowTime;
import com.theater.booking.repository.MovieRepository;
import com.theater.booking.repository.SeatRepository;
import com.theater.booking.repository.ShowTimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private ShowTimeRepository showTimeRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Override
    public void run(String... args) throws Exception {
        if (movieRepository.count() == 0) {
            // Movie 1
            Movie movie1 = new Movie();
            movie1.setTitle("Avatar: The Way of Water");
            movie1.setGenre("Sci-Fi, Action");
            movie1.setDescription("Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.");
            movie1.setPosterUrl("https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1025&auto=format&fit=crop");
            movie1.setDuration("3h 12m");
            movie1.setRating(7.8);
            movieRepository.save(movie1);

            // Movie 2
            Movie movie2 = new Movie();
            movie2.setTitle("The Dark Knight");
            movie2.setGenre("Action, Crime");
            movie2.setDescription("When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.");
            movie2.setPosterUrl("https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1170&auto=format&fit=crop");
            movie2.setDuration("2h 32m");
            movie2.setRating(9.0);
            movieRepository.save(movie2);

            // Movie 3
            Movie movie3 = new Movie();
            movie3.setTitle("Inception");
            movie3.setGenre("Sci-Fi, Adventure");
            movie3.setDescription("A thief who steals corporate secrets through the use of dream-sharing technology.");
            movie3.setPosterUrl("https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1170&auto=format&fit=crop");
            movie3.setDuration("2h 28m");
            movie3.setRating(8.8);
            movieRepository.save(movie3);

            // Add ShowTimes for Movie 1
            createShowTime(movie1, "10:00 AM", 250.0);
            createShowTime(movie1, "02:00 PM", 300.0);
            createShowTime(movie1, "06:00 PM", 350.0);

            // Add ShowTimes for Movie 2
            createShowTime(movie2, "11:00 AM", 200.0);
            createShowTime(movie2, "03:00 PM", 250.0);
            createShowTime(movie2, "07:00 PM", 300.0);

            // Add ShowTimes for Movie 3
            createShowTime(movie3, "12:00 PM", 220.0);
            createShowTime(movie3, "04:00 PM", 280.0);
            createShowTime(movie3, "08:00 PM", 320.0);
        }
    }

    private void createShowTime(Movie movie, String time, Double price) {
        ShowTime showTime = new ShowTime();
        showTime.setMovie(movie);
        showTime.setTime(time);
        showTime.setPrice(price);
        showTimeRepository.save(showTime);

        // Add 25 seats for each showtime (5x5 grid)
        List<Seat> seats = new ArrayList<>();
        for (int row = 1; row <= 5; row++) {
            for (int col = 1; col <= 5; col++) {
                Seat seat = new Seat();
                seat.setRowNum(row);
                seat.setColNum(col);
                seat.setIsBooked(false);
                seat.setShowTime(showTime);
                seats.add(seat);
            }
        }
        seatRepository.saveAll(seats);
    }
}
