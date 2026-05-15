import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const MovieCard = ({ movie }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass overflow-hidden group flex flex-col h-full"
    >
      <div className="relative h-80 overflow-hidden">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 glass px-2 py-1 flex items-center gap-1 text-sm font-bold text-yellow-400">
          <Star size={14} fill="currentColor" />
          {movie.rating}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{movie.title}</h3>
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">{movie.description}</p>
        
        <div className="flex items-center gap-4 mb-6 text-sm text-text-secondary">
          <span className="flex items-center gap-1"><Clock size={14} /> {movie.duration}</span>
          <span className="px-2 py-0.5 rounded-full bg-white/5 text-xs">{movie.genre}</span>
        </div>
        
        <Link to={`/book/${movie.id}`} className="btn btn-primary w-full justify-center mt-auto">
          Book Now
        </Link>
      </div>
    </motion.div>
  );
};

export default MovieCard;
