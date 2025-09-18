
import React, { useState, useEffect } from 'react';
import { Movie, Showtime, Cinema, Seat } from './types';
import { MOVIES, CINEMAS, PYTHON_SNIPPETS } from './constants';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import ShowtimeSelector from './components/ShowtimeSelector';
import SeatSelector from './components/SeatSelector';
import CodeViewer from './components/CodeViewer';
import ChevronLeftIcon from './components/icons/ChevronLeftIcon';

type View = 'list' | 'details' | 'seating';

const App: React.FC = () => {
  const [view, setView] = useState<View>('list');
  const [movies] = useState<Movie[]>(MOVIES);
  const [cinemas] = useState<Cinema[]>(CINEMAS);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    setView('details');
  };

  const handleSelectShowtime = (showtime: Showtime) => {
    setSelectedShowtime(showtime);
    setView('seating');
  };
  
  const handleBack = () => {
    if (view === 'seating') {
      setSelectedSeats([]);
      setSelectedShowtime(null);
      setView('details');
    } else if (view === 'details') {
      setSelectedMovie(null);
      setView('list');
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'list':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onSelectMovie={handleSelectMovie} />
            ))}
          </div>
        );
      case 'details':
        return selectedMovie && (
          <ShowtimeSelector 
            movie={selectedMovie} 
            cinemas={cinemas} 
            onSelectShowtime={handleSelectShowtime} 
          />
        );
      case 'seating':
        return selectedMovie && selectedShowtime && (
          <SeatSelector 
            movie={selectedMovie}
            showtime={selectedShowtime}
            selectedSeats={selectedSeats}
            setSelectedSeats={setSelectedSeats}
          />
        );
      default:
        return null;
    }
  };

  const getCodeSnippet = () => {
    switch (view) {
      case 'list':
        return PYTHON_SNIPPETS.getMovies;
      case 'details':
        return PYTHON_SNIPPETS.getShowtimes;
      case 'seating':
        return PYTHON_SNIPPETS.createBooking;
      default:
        return { title: '', code: '' };
    }
  };
  
  const { title, code } = getCodeSnippet();

  return (
    <div className="min-h-screen bg-brand-bg font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/5 xl:w-2/3 animate-fade-in">
            {view !== 'list' && (
              <button 
                onClick={handleBack} 
                className="mb-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
              >
                <ChevronLeftIcon />
                Back
              </button>
            )}
            {renderContent()}
          </div>
          <div className="lg:w-2/5 xl:w-1/3">
             <div className="sticky top-8">
               <CodeViewer title={title} code={code} />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
