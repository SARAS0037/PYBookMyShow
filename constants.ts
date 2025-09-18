
import { Movie, Cinema, Showtime } from './types';

export const MOVIES: Movie[] = [
  { id: 1, title: 'Cosmic Odyssey', posterUrl: 'https://picsum.photos/400/600?random=1', genre: 'Sci-Fi/Adventure', duration: '2h 30m', rating: 'UA' },
  { id: 2, title: 'Echoes of the Past', posterUrl: 'https://picsum.photos/400/600?random=2', genre: 'Drama/Mystery', duration: '2h 15m', rating: 'A' },
  { id: 3, title: 'The Last Stand', posterUrl: 'https://picsum.photos/400/600?random=3', genre: 'Action/Thriller', duration: '2h 10m', rating: 'A' },
  { id: 4, title: 'Cybernetic Dreams', posterUrl: 'https://picsum.photos/400/600?random=4', genre: 'Sci-Fi/Action', duration: '2h 25m', rating: 'UA' },
  { id: 5, title: 'Whimsical Woods', posterUrl: 'https://picsum.photos/400/600?random=5', genre: 'Animation/Family', duration: '1h 45m', rating: 'U' },
  { id: 6, title: 'City of Shadows', posterUrl: 'https://picsum.photos/400/600?random=6', genre: 'Crime/Noir', duration: '2h 05m', rating: 'A' },
];

export const CINEMAS: Cinema[] = [
    { id: 1, name: 'Cineplex Grand', location: 'Downtown' },
    { id: 2, name: 'Galaxy Cinemas', location: 'Uptown Mall' },
    { id: 3, name: 'Starlight Movies', location: 'Westside Plaza' },
];

export const PYTHON_SNIPPETS = {
  getMovies: {
    title: 'GET /api/movies',
    code: `
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI()

class Movie(BaseModel):
    id: int
    title: string
    poster_url: str
    genre: str

# In-memory database for demonstration
MOVIES_DB = [
    {"id": 1, "title": "Cosmic Odyssey", ...},
    {"id": 2, "title": "Echoes of the Past", ...},
    # ... more movies
]

@app.get("/api/movies", response_model=List[Movie])
async def get_all_movies():
    """
    Retrieves a list of all available movies.
    This endpoint is called when the user first visits the page.
    """
    return MOVIES_DB
`
  },
  getShowtimes: {
    title: 'GET /api/movies/{movie_id}/showtimes',
    code: `
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

# ... (FastAPI app and models defined above)

class Showtime(BaseModel):
    id: str
    time: str
    cinema_name: str

# Dummy data for showtimes
SHOWTIMES_DB = {
    1: [{"id": "s1", "time": "10:00 AM", "cinema_name": "Cineplex Grand"}, ...],
    2: [{"id": "s5", "time": "11:30 AM", "cinema_name": "Galaxy Cinemas"}, ...],
}

@app.get("/api/movies/{movie_id}/showtimes", response_model=List[Showtime])
async def get_movie_showtimes(movie_id: int):
    """
    Fetches showtimes for a specific movie.
    This is triggered when a user clicks on a movie poster.
    """
    if movie_id not in SHOWTIMES_DB:
        raise HTTPException(status_code=404, detail="Movie not found")
    return SHOWTIMES_DB[movie_id]
`
  },
  createBooking: {
    title: 'POST /api/bookings',
    code: `
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

# ... (FastAPI app defined above)

class BookingRequest(BaseModel):
    user_id: int
    showtime_id: str
    seats: List[str] # e.g., ["A1", "A2"]

class BookingResponse(BaseModel):
    booking_id: str
    status: str
    total_amount: float

@app.post("/api/bookings", response_model=BookingResponse)
async def create_booking(request: BookingRequest):
    """
    Processes a new booking.
    This endpoint is called when the user clicks 'Confirm Booking'.
    It would normally involve payment processing and database updates.
    """
    # 1. Validate showtime and seats
    # 2. Lock seats to prevent double booking
    # 3. Process payment (mocked here)
    # 4. Create booking record in the database
    
    total_price = len(request.seats) * 150.0 # Assuming price is 150
    
    return BookingResponse(
        booking_id="BK12345XYZ",
        status="confirmed",
        total_amount=total_price
    )
`
  }
};
