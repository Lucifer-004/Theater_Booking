import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById, bookTicket } from '../services/api';
import { Calendar, Clock, MapPin, CheckCircle2, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingInProgress, setBookingInProgress] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    getMovieById(id).then(res => {
      setMovie(res.data);
      if (res.data?.showTimes && res.data.showTimes.length > 0) {
        setSelectedShow(res.data.showTimes[0]);
      }
      setLoading(false);
    }).catch(err => {
      console.error("Failed to fetch movie details:", err);
      alert("Could not load movie details. Please try again.");
      setLoading(false);
    });
  }, [id]);

  const handleBooking = async () => {
    if (!selectedSeat || !selectedShow) return;
    
    setBookingInProgress(true);
    try {
      await bookTicket({
        showTimeId: selectedShow.id,
        seatId: selectedSeat.id,
        customerName: "John Doe",
        customerEmail: "john@example.com"
      });
      setShowSuccess(true);
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (err) {
      alert("Booking failed: " + (err.response?.data?.message || err.message));
    } finally {
      setBookingInProgress(false);
    }
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center text-primary font-bold">
      Loading Movie Details...
    </div>
  );

  if (!movie) return (
    <div className="text-center py-20 text-xl text-red-500">
      Movie not found.
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left: Movie Info */}
        <div className="lg:col-span-1">
          <div className="glass overflow-hidden sticky top-28">
            <img src={movie.posterUrl} alt={movie.title} className="w-full h-80 object-cover" />
            <div className="p-8">
              <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>
              <p className="text-text-secondary mb-6 leading-relaxed">{movie.description}</p>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3"><Clock size={18} className="text-primary" /> {movie.duration}</div>
                <div className="flex items-center gap-3"><Calendar size={18} className="text-primary" /> Tomorrow, 16th May</div>
                <div className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> Cineplex Grand Mall</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Selection */}
        <div className="lg:col-span-2 space-y-8">
          {/* Show Times */}
          <section className="glass p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Clock size={22} className="text-primary" /> Select Show Time
            </h3>
            <div className="flex flex-wrap gap-4">
              {movie.showTimes?.map(show => (
                <button
                  key={show.id}
                  onClick={() => {
                    setSelectedShow(show);
                    setSelectedSeat(null);
                  }}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all ${
                    selectedShow?.id === show.id 
                    ? 'bg-primary text-white shadow-xl shadow-primary/40 scale-105' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50'
                  }`}
                >
                  {show.time}
                  <div className="text-xs opacity-70 mt-1">Rs. {show.price}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Seat Selection */}
          <section className="glass p-8">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Ticket size={22} className="text-primary" /> Choose Your Seat
            </h3>
            
            <div className="flex flex-col items-center">
              <div className="w-full max-w-md h-2 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full mb-12 shadow-[0_4px_20px_rgba(99,102,241,0.6)]"></div>
              <div className="text-[10px] text-text-secondary uppercase tracking-[0.4em] mb-12">Screen This Side</div>

              <div className="grid grid-cols-5 gap-6 mb-12">
                {selectedShow?.seats?.map(seat => (
                  <button
                    key={seat.id}
                    disabled={seat.isBooked}
                    onClick={() => setSelectedSeat(seat)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold transition-all
                      ${seat.isBooked ? 'bg-red-500/10 text-red-500/30 cursor-not-allowed border border-red-500/10' : 
                        selectedSeat?.id === seat.id ? 'bg-accent text-white scale-110 shadow-xl shadow-accent/40 rotate-3' : 
                        'bg-white/5 border border-white/10 hover:border-accent hover:text-accent hover:scale-105'}`}
                  >
                    {seat.rowNum}{String.fromCharCode(64 + seat.colNum)}
                  </button>
                )) || <div className="text-text-secondary py-12 italic">Please select a show time above to view seats.</div>}
              </div>

              <div className="flex gap-8 text-sm text-text-secondary bg-white/5 px-8 py-4 rounded-full">
                <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-md bg-white/10 border border-white/10"></div> Available</div>
                <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-md bg-red-500/20 border border-red-500/20"></div> Booked</div>
                <div className="flex items-center gap-3"><div className="w-4 h-4 rounded-md bg-accent"></div> Selected</div>
              </div>
            </div>
          </section>

          {/* Checkout Footer */}
          <div className="glass p-8 flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 border-primary/30">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <div className="text-sm text-text-secondary mb-1">Selected Seat: <span className="text-text-primary font-extrabold">{selectedSeat ? `${selectedSeat.rowNum}${String.fromCharCode(64 + selectedSeat.colNum)}` : 'None'}</span></div>
              <div className="text-3xl font-black text-text-primary tracking-tight">Total: Rs. {selectedSeat && selectedShow ? selectedShow.price : 0}</div>
            </div>
            <button 
              onClick={handleBooking}
              disabled={!selectedSeat || bookingInProgress}
              className="btn btn-primary px-16 py-5 text-xl font-black rounded-2xl shadow-2xl shadow-primary/50 disabled:opacity-30 disabled:cursor-not-allowed group"
            >
              <span className="flex items-center gap-3">
                {bookingInProgress ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Confirm Booking <CheckCircle2 size={24} className="group-hover:scale-125 transition-transform" /></>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-dark/95 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="glass p-16 text-center max-w-md mx-4"
            >
              <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={56} className="text-accent" />
              </div>
              <h2 className="text-4xl font-black mb-4 tracking-tight">Success!</h2>
              <p className="text-text-secondary text-lg">Your ticket has been booked. Redirecting to your library...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingPage;
