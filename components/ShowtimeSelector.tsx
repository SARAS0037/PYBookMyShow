
import React from 'react';
import { Movie, Cinema, Showtime } from '../types';

interface ShowtimeSelectorProps {
  movie: Movie;
  cinemas: Cinema[];
  onSelectShowtime: (showtime: Showtime) => void;
}

const ShowtimeSelector: React.FC<ShowtimeSelectorProps> = ({ movie, cinemas, onSelectShowtime }) => {
  const getShowtimesForCinema = (cinemaId: number): Showtime[] => {
    // Dummy showtimes for demonstration
    const times = ["10:30 AM", "02:00 PM", "06:15 PM", "10:00 PM"];
    return times.map((time, index) => ({
      id: `${cinemaId}-${movie.id}-${index}`,
      time,
      cinemaId,
      movieId: movie.id,
      price: 250 + Math.floor(Math.random() * 100) // Random price for variety
    }));
  };

  return (
    <div className="bg-brand-dark rounded-lg p-6 shadow-xl">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={movie.posterUrl} alt={movie.title} className="w-48 h-72 rounded-lg object-cover self-center md:self-start"/>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-white">{movie.title}</h2>
          <div className="flex items-center space-x-4 my-3 text-gray-300">
            <span>{movie.genre}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <span>•</span>
            <span className="border border-gray-500 px-2 py-0.5 rounded text-sm">{movie.rating}</span>
          </div>
          <p className="text-gray-400">A placeholder description for the movie. This section could contain a synopsis, cast information, and reviews in a real application.</p>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-2xl font-semibold border-b-2 border-brand-red pb-2 mb-4">Showtimes</h3>
        {cinemas.map(cinema => (
          <div key={cinema.id} className="mb-6 bg-gray-900/50 p-4 rounded-md">
            <h4 className="text-xl font-bold text-gray-200">{cinema.name}</h4>
            <p className="text-sm text-gray-500 mb-3">{cinema.location}</p>
            <div className="flex flex-wrap gap-3">
              {getShowtimesForCinema(cinema.id).map(showtime => (
                <button 
                  key={showtime.id} 
                  onClick={() => onSelectShowtime(showtime)}
                  className="px-4 py-2 bg-gray-700 text-green-400 border border-gray-600 rounded-md hover:bg-green-500 hover:text-white transition-all duration-200"
                >
                  {showtime.time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowtimeSelector;
