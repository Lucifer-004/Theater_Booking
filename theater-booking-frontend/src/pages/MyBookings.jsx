import React, { useState, useEffect } from 'react';
import { getBookings, cancelBooking } from '../services/api';
import { Trash2, Calendar, Clock, Ticket as TicketIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    getBookings().then(res => {
      setBookings(res.data);
      setLoading(false);
    }).catch(err => {
      console.error("Failed to fetch bookings:", err);
      setLoading(false);
    });
  };

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this ticket?")) {
      await cancelBooking(id);
      setBookings(prev => prev.filter(b => b.id !== id));
    }
  };

  if (loading) return <div className="flex justify-center items-center h-[60vh] text-primary">Loading your tickets...</div>;

  return (
    <div className="container">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">My <span className="text-primary">Tickets</span></h1>
        <p className="text-text-secondary">View and manage your upcoming movie bookings.</p>
      </header>

      {bookings.length === 0 ? (
        <div className="glass p-12 text-center">
          <TicketIcon size={64} className="text-text-secondary/20 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-2">No tickets found</h3>
          <p className="text-text-secondary mb-8">You haven't booked any movies yet.</p>
          <button onClick={() => window.location.href = '/'} className="btn btn-primary">Book a Movie</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence>
            {bookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -100 }}
                className="glass p-6 flex gap-6 relative group overflow-hidden"
              >
                <div className="w-24 h-32 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={booking.showTime.movie.posterUrl} 
                    alt="poster" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold mb-2">{booking.showTime.movie.title}</h3>
                    <button 
                      onClick={() => handleCancel(booking.id)}
                      className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                      title="Cancel Ticket"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <div className="space-y-2 text-sm text-text-secondary">
                    <div className="flex items-center gap-2"><Clock size={14} className="text-primary" /> {booking.showTime.time}</div>
                    <div className="flex items-center gap-2"><Calendar size={14} className="text-primary" /> Tomorrow, 16th May</div>
                    <div className="flex items-center gap-2">
                      <TicketIcon size={14} className="text-primary" /> 
                      Seat: <span className="text-text-primary font-bold">{booking.seat.rowNum}{String.fromCharCode(64 + booking.seat.colNum)}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-xs uppercase tracking-wider opacity-50">Price Paid</span>
                    <span className="font-bold text-accent">Rs. {booking.totalPrice}</span>
                  </div>
                </div>

                {/* Ticket Cutout Effect */}
                <div className="absolute top-1/2 -left-4 w-8 h-8 bg-bg-dark rounded-full -translate-y-1/2"></div>
                <div className="absolute top-1/2 -right-4 w-8 h-8 bg-bg-dark rounded-full -translate-y-1/2"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
