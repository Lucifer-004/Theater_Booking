package com.theater.booking.dto;

import lombok.Data;

public class BookingRequest {
    private Long showTimeId;
    private Long seatId;
    private String customerName;
    private String customerEmail;

    public Long getShowTimeId() { return showTimeId; }
    public void setShowTimeId(Long showTimeId) { this.showTimeId = showTimeId; }
    public Long getSeatId() { return seatId; }
    public void setSeatId(Long seatId) { this.seatId = seatId; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
}
