
export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  genre: string;
  duration: string;
  rating: string;
}

export interface Showtime {
  id: string;
  time: string;
  cinemaId: number;
  movieId: number;
  price: number;
}

export interface Cinema {
  id: number;
  name: string;
  location: string;
}

export interface Seat {
    id: string;
    status: 'available' | 'selected' | 'booked';
}
