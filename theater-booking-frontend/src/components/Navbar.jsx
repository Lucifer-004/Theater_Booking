import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Ticket } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass sticky top-4 z-50 mx-4 mt-4 px-8 py-4 flex justify-between items-center border-white/5">
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        <Film className="text-primary" />
        <span>CineBook</span>
      </Link>
      
      <div className="flex gap-6 items-center">
        <Link to="/" className="text-text-secondary hover:text-text-primary transition-colors">Movies</Link>
        <Link to="/my-bookings" className="btn btn-primary">
          <Ticket size={18} />
          My Tickets
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
