
import React from 'react';
import { Movie, Showtime, Seat } from '../types';

interface SeatSelectorProps {
  movie: Movie;
  showtime: Showtime;
  selectedSeats: Seat[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<Seat[]>>;
}

const SeatSelector: React.FC<SeatSelectorProps> = ({ movie, showtime, selectedSeats, setSelectedSeats }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = Array.from({ length: 12 }, (_, i) => i + 1);

  // Generate a semi-random layout of booked seats for demonstration
  const isBooked = (row: string, col: number) => {
    return (row.charCodeAt(0) * col) % (Math.random() * 20 + 5) < 3;
  };

  const handleSeatClick = (seatId: string) => {
    const isSelected = selectedSeats.some(s => s.id === seatId);
    if (isSelected) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, { id: seatId, status: 'selected' }]);
    }
  };

  const getSeatClass = (row: string, col: number) => {
    const seatId = `${row}${col}`;
    if (isBooked(row, col)) return 'bg-gray-600 cursor-not-allowed';
    if (selectedSeats.some(s => s.id === seatId)) return 'bg-brand-red scale-110';
    return 'bg-gray-800 hover:bg-gray-700';
  };
  
  const totalPrice = selectedSeats.length * showtime.price;

  return (
    <div className="bg-brand-dark rounded-lg p-6 shadow-xl flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-1">{movie.title}</h2>
        <p className="text-gray-400 mb-6">{showtime.time} at Cineplex Grand</p>

        {/* Screen */}
        <div className="w-full mb-8">
            <div className="h-2 bg-white rounded-t-full opacity-50"></div>
            <div className="w-full text-center text-gray-400 tracking-widest text-sm py-1 bg-black">SCREEN</div>
        </div>

        {/* Seats */}
        <div className="space-y-2 mb-8">
            {rows.map(row => (
                <div key={row} className="flex items-center justify-center space-x-2">
                    <span className="w-6 text-center text-gray-500">{row}</span>
                    {cols.map(col => {
                        const seatId = `${row}${col}`;
                        const booked = isBooked(row, col);
                        return (
                            <div 
                                key={seatId}
                                onClick={() => !booked && handleSeatClick(seatId)}
                                className={`w-6 h-6 rounded-t-md cursor-pointer transition-all duration-200 ${getSeatClass(row, col)}`}
                            />
                        );
                    })}
                </div>
            ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-6 text-sm text-gray-400 mb-8">
            <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-md bg-gray-800"></div><span>Available</span></div>
            <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-md bg-brand-red"></div><span>Selected</span></div>
            <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-md bg-gray-600"></div><span>Booked</span></div>
        </div>
        
        {/* Booking Summary */}
        <div className="w-full max-w-md bg-gray-900/50 p-4 rounded-md flex justify-between items-center">
            <div>
                <p className="text-lg">Total: <span className="font-bold text-xl">₹{totalPrice.toFixed(2)}</span></p>
                {selectedSeats.length > 0 && <p className="text-sm text-gray-400">Seats: {selectedSeats.map(s => s.id).join(', ')}</p>}
            </div>
            <button 
                disabled={selectedSeats.length === 0}
                className="bg-brand-red px-8 py-3 rounded-lg font-bold text-white hover:bg-red-600 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed">
                Confirm Booking
            </button>
        </div>
    </div>
  );
};

export default SeatSelector;
