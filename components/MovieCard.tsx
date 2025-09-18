
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectMovie }) => {
  return (
    <div 
      className="group cursor-pointer transform hover:scale-105 transition-transform duration-300"
      onClick={() => onSelectMovie(movie)}
    >
      <div className="rounded-lg overflow-hidden shadow-2xl">
        <img src={movie.posterUrl} alt={movie.title} className="w-full h-auto object-cover" />
      </div>
      <div className="mt-3 text-center">
        <h3 className="text-white font-semibold truncate group-hover:text-brand-red transition-colors duration-200">{movie.title}</h3>
        <p className="text-gray-400 text-sm">{movie.genre}</p>
      </div>
    </div>
  );
};

export default MovieCard;
