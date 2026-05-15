package com.theater.booking.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@Entity
public class ShowTime {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String time;
    private Double price;

    @ManyToOne
    @JoinColumn(name = "movie_id")
    @JsonIgnoreProperties({"showTimes"})
    private Movie movie;

    @OneToMany(mappedBy = "showTime", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<Seat> seats;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public Movie getMovie() { return movie; }
    public void setMovie(Movie movie) { this.movie = movie; }
    public List<Seat> getSeats() { return seats; }
    public void setSeats(List<Seat> seats) { this.seats = seats; }
}
