import { useState } from 'react'
import './App.css'

// Types
interface Movie {
  id: number
  title: string
  poster: string
  description: string
  duration: string
  genre: string
  rating: string
}

interface Showtime {
  id: number
  time: string
  date: string
  format: string
}

interface Seat {
  id: string
  row: string
  number: number
  available: boolean
  price: number
}

interface Reservation {
  name: string
  email: string
  phone: string
}

interface District {
  id: number
  name: string
}

interface Theater {
  id: number
  name: string
  districtId: number
  address: string
}

// Components
function MovieList({ movies, onSelectMovie }: { movies: Movie[], onSelectMovie: (movie: Movie) => void }) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Now Showing</h2>
        <p className="text-sm md:text-base text-gray-600">Choose your movie and enjoy the show</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 overflow-hidden"
            onClick={() => onSelectMovie(movie)}
          >
            {/* Image Container */}
            <div className="relative h-64 md:h-64 w-full">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              
              {/* === MOBILE OVERLAY (Visible only on mobile) === */}
              {/* The gradient ensures text is readable regardless of the image color */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent md:hidden flex flex-col justify-end p-3">
                <h3 className="text-white font-bold text-lg leading-tight mb-1">{movie.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-300 font-medium">
                  <span>{movie.genre}</span>
                  <div className="flex items-center gap-1">
                     {/* Simple clock icon using SVG */}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{movie.duration}</span>
                  </div>
                </div>
              </div>

              {/* Rating Badge (Absolute positioned on top-right for both) */}
              <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-0.5 rounded-md text-xs font-bold shadow-sm">
                {movie.rating}
              </div>
            </div>

            {/* === DESKTOP DETAILS (Hidden on mobile, visible on medium screens+) === */}
            <div className="hidden md:flex flex-col p-4 border-t border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">{movie.title}</h3>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                  {movie.genre}
                </span>
                <span className="text-xs">{movie.duration}</span>
              </div>
              <p className="text-gray-500 text-xs line-clamp-2">
                {movie.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
function MovieDetails({ movie, onProceed }: { movie: Movie, onProceed: () => void }) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img src={movie.poster} alt={movie.title} className="w-full h-64 md:h-full object-cover" />
          </div>
          <div className="md:w-2/3 p-6">
            <div className="flex items-center gap-4 mb-4">
              <h2 className="text-3xl font-bold text-gray-900">{movie.title}</h2>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">{movie.rating}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-sm font-medium text-gray-500">Genre</span>
                <p className="text-gray-900">{movie.genre}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">Duration</span>
                <p className="text-gray-900">{movie.duration}</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{movie.description}</p>
            <div className="mt-6">
              <button
                onClick={onProceed}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
              >
                Select Theater & Showtime
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DistrictAndTheaterSelection({ districts, theaters, showtimes, onSelectShowtime }: { districts: District[], theaters: Theater[], showtimes: Showtime[], onSelectShowtime: (showtime: Showtime) => void }) {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null)
  const [selectedTheater, setSelectedTheater] = useState<Theater | null>(null)

  const availableTheaters = selectedDistrict
    ? theaters.filter(theater => theater.districtId === selectedDistrict.id)
    : []

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Select Your Theater & Showtime</h3>
        
        {/* District Selection */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-900 mb-4">Choose a District</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {districts.map(district => (
              <button
                key={district.id}
                onClick={() => {
                  setSelectedDistrict(district)
                  setSelectedTheater(null)
                }}
                className={`py-3 px-4 rounded-lg font-medium transition-all duration-200 border-2 ${
                  selectedDistrict?.id === district.id
                    ? 'bg-blue-500 text-white border-blue-500 shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-900 border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                {district.name}
              </button>
            ))}
          </div>
        </div>

        {/* Theater Selection */}
        {selectedDistrict && (
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Theaters in {selectedDistrict.name}
            </label>
            {availableTheaters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableTheaters.map(theater => (
                  <button
                    key={theater.id}
                    onClick={() => setSelectedTheater(theater)}
                    className={`py-4 px-6 rounded-lg font-medium transition-all duration-200 border-2 text-left ${
                      selectedTheater?.id === theater.id
                        ? 'bg-green-500 text-white border-green-500 shadow-lg transform scale-105'
                        : 'bg-gray-50 text-gray-900 border-gray-200 hover:border-green-400 hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-bold text-lg">{theater.name}</div>
                    <div className="text-sm opacity-80">{theater.address}</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-600">No theaters available in this district</p>
              </div>
            )}
          </div>
        )}

        {/* Showtime Selection */}
        {selectedTheater && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Available Showtimes at {selectedTheater.name}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {showtimes.map(showtime => (
                <button
                  key={showtime.id}
                  onClick={() => onSelectShowtime(showtime)}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium py-4 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
                >
                  <div className="text-center">
                    <div className="text-lg font-bold">{showtime.time}</div>
                    <div className="text-sm opacity-90">{showtime.date}</div>
                    <div className="text-xs bg-white bg-opacity-20 rounded px-2 py-1 mt-1">{showtime.format}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {!selectedDistrict && (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">Please select a district to view available theaters</p>
          </div>
        )}

        {selectedDistrict && !selectedTheater && (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">Please select a theater to view available showtimes</p>
          </div>
        )}
      </div>
    </div>
  )
}

function SeatSelection({ seats, selectedSeats, onToggleSeat, onProceed }: { seats: Seat[], selectedSeats: Seat[], onToggleSeat: (seat: Seat) => void, onProceed: () => void }) {
  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Your Seats</h2>
        <p className="text-gray-600">Choose your preferred seats for the best viewing experience</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="bg-gray-800 text-white text-center py-4 rounded-lg mb-8 font-bold text-lg">
          SCREEN
        </div>

        <div className="grid grid-cols-10 gap-2 mb-8 max-w-2xl mx-auto">
          {seats.map(seat => (
            <button
              key={seat.id}
              className={`w-10 h-10 rounded border-2 font-bold text-xs transition-all duration-200 ${
                !seat.available
                  ? 'bg-red-500 border-red-500 text-white cursor-not-allowed'
                  : selectedSeats.find(s => s.id === seat.id)
                  ? 'bg-yellow-400 border-yellow-400 text-black shadow-lg'
                  : 'bg-green-500 border-green-500 text-white hover:bg-green-600'
              }`}
              onClick={() => onToggleSeat(seat)}
              disabled={!seat.available}
            >
              {seat.row}{seat.number}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-green-500 border-2 border-green-500 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-yellow-400 border-2 border-yellow-400 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-red-500 border-2 border-red-500 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Unavailable</span>
          </div>
        </div>

        {selectedSeats.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-gray-900">
                {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
              </span>
              <span className="text-2xl font-bold text-green-600">${totalPrice}</span>
            </div>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={onProceed}
            disabled={selectedSeats.length === 0}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          >
            Proceed to Checkout ({selectedSeats.length} seats)
          </button>
        </div>
      </div>
    </div>
  )
}

function ReservationForm({ reservation, setReservation, onSubmit }: { reservation: Reservation, setReservation: (res: Reservation) => void, onSubmit: () => void }) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReservation({ ...reservation, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Booking</h2>
          <p className="text-gray-600">Please provide your details to confirm the reservation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={reservation.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={reservation.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={reservation.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your phone number"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Confirm Reservation
          </button>
        </form>
      </div>
    </div>
  )
}

function Confirmation({ movie, showtime, seats, reservation, onReset }: { movie: Movie, showtime: Showtime, seats: Seat[], reservation: Reservation, onReset: () => void }) {
  const totalPrice = seats.reduce((sum, seat) => sum + seat.price, 0)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-green-600 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600">Your reservation has been successfully processed</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{movie.title}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <span className="text-sm font-medium text-gray-500">Showtime</span>
              <p className="text-gray-900 font-medium">{showtime.date} at {showtime.time}</p>
              <p className="text-sm text-gray-600">{showtime.format}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Seats</span>
              <p className="text-gray-900 font-medium">{seats.map(s => s.id).join(', ')}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">Tickets ({seats.length})</span>
              <span className="font-medium">${totalPrice}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total</span>
              <span className="text-green-600">${totalPrice}</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-bold text-blue-900 mb-2">Customer Details</h4>
          <div className="text-sm text-blue-800">
            <p><strong>Name:</strong> {reservation.name}</p>
            <p><strong>Email:</strong> {reservation.email}</p>
            <p><strong>Phone:</strong> {reservation.phone}</p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onReset}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Book Another Movie
          </button>
        </div>
      </div>
    </div>
  )
}

// Mock data
const movies: Movie[] = [
  {
    id: 1,
    title: "The Matrix",
    poster: "https://picsum.photos/400/600?random=1",
    description: "A computer hacker learns about the true nature of reality and his role in the war against its controllers.",
    duration: "136 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  },
  {
    id: 2,
    title: "Inception",
    poster: "https://picsum.photos/400/600?random=2",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    duration: "148 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster: "https://picsum.photos/400/600?random=3",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    duration: "152 min",
    genre: "Action",
    rating: "PG-13"
  },
  {
    id: 4,
    title: "Interstellar",
    poster: "https://picsum.photos/400/600?random=4",
    description: "A team of astronauts travel through a wormhole near Saturn in search of a new home for humanity.",
    duration: "169 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    poster: "https://picsum.photos/400/600?random=5",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    duration: "142 min",
    genre: "Drama",
    rating: "R"
  },
  {
    id: 6,
    title: "Pulp Fiction",
    poster: "https://picsum.photos/400/600?random=6",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    duration: "154 min",
    genre: "Crime",
    rating: "R"
  },
  {
    id: 7,
    title: "The Godfather",
    poster: "https://picsum.photos/400/600?random=7",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
    duration: "175 min",
    genre: "Crime",
    rating: "R"
  },
  {
    id: 8,
    title: "Forrest Gump",
    poster: "https://picsum.photos/400/600?random=8",
    description: "The presidencies of Kennedy and Johnson unfold from the perspective of an Alabama man with an IQ of 75.",
    duration: "142 min",
    genre: "Drama",
    rating: "PG-13"
  },
  {
    id: 9,
    title: "The Avengers",
    poster: "https://picsum.photos/400/600?random=9",
    description: "Earth's mightiest heroes must come together and learn to fight as a team to save the world from an alien invasion.",
    duration: "143 min",
    genre: "Action",
    rating: "PG-13"
  },
  {
    id: 10,
    title: "Avatar",
    poster: "https://picsum.photos/400/600?random=10",
    description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
    duration: "162 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  },
  {
    id: 11,
    title: "Gladiator",
    poster: "https://picsum.photos/400/600?random=11",
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    duration: "155 min",
    genre: "Action",
    rating: "R"
  },
  {
    id: 12,
    title: "The Lion King",
    poster: "https://picsum.photos/400/600?random=12",
    description: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
    duration: "88 min",
    genre: "Animation",
    rating: "G"
  },
  {
    id: 13,
    title: "Titanic",
    poster: "https://picsum.photos/400/600?random=13",
    description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
    duration: "194 min",
    genre: "Romance",
    rating: "PG-13"
  },
  {
    id: 14,
    title: "The Silence of the Lambs",
    poster: "https://picsum.photos/400/600?random=14",
    description: "A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    duration: "118 min",
    genre: "Thriller",
    rating: "R"
  },
  {
    id: 15,
    title: "Jurassic Park",
    poster: "https://picsum.photos/400/600?random=15",
    description: "A pragmatic paleontologist touring an almost complete theme park is tasked with protecting a couple of kids when a power failure allows the park's cloned dinosaurs to roam free.",
    duration: "127 min",
    genre: "Adventure",
    rating: "PG-13"
  },
  {
    id: 16,
    title: "The Social Network",
    poster: "https://picsum.photos/400/600?random=16",
    description: "As Harvard student Mark Zuckerberg creates the social networking site Facebook, he is sued by multiple people and ends up alienating his only close friend.",
    duration: "120 min",
    genre: "Drama",
    rating: "PG-13"
  },
  {
    id: 17,
    title: "Inception",
    poster: "https://picsum.photos/400/600?random=17",
    description: "A skilled thief who steals corporate secrets through dream-sharing technology.",
    duration: "148 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  },
  {
    id: 18,
    title: "The Prestige",
    poster: "https://picsum.photos/400/600?random=18",
    description: "After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion whilst sacrificing everything to outwit each other.",
    duration: "130 min",
    genre: "Mystery",
    rating: "PG-13"
  },
  {
    id: 19,
    title: "Parasite",
    poster: "https://picsum.photos/400/600?random=19",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    duration: "132 min",
    genre: "Thriller",
    rating: "R"
  },
  {
    id: 20,
    title: "Dune",
    poster: "https://picsum.photos/400/600?random=20",
    description: "Paul Atreides, a brilliant young man, must travel to the dangerous planet Arrakis to ensure the future of his family and people.",
    duration: "155 min",
    genre: "Sci-Fi",
    rating: "PG-13"
  }
]

const showtimes: Showtime[] = [
  { id: 1, time: "10:00 AM", date: "2026-01-20", format: "2D" },
  { id: 2, time: "2:00 PM", date: "2026-01-20", format: "3D" },
  { id: 3, time: "6:00 PM", date: "2026-01-20", format: "IMAX" },
  { id: 4, time: "9:00 PM", date: "2026-01-20", format: "2D" }
]

const districts: District[] = [
  { id: 1, name: "Colombo" },
  { id: 2, name: "Kandy" },
  { id: 3, name: "Galle" },
  { id: 4, name: "Negombo" },
  { id: 5, name: "Anuradhapura" },
  { id: 6, name: "Jaffna" }
]

const theaters: Theater[] = [
  { id: 1, name: "Regal Cinema", districtId: 1, address: "Colombo City Center" },
  { id: 2, name: "Liberty Cinema", districtId: 1, address: "Mount Lavinia" },
  { id: 3, name: "Crystal Theater", districtId: 1, address: "Galle Face" },
  { id: 4, name: "Kandy Cinema Hall", districtId: 2, address: "Kandy City" },
  { id: 5, name: "Royal Theatre", districtId: 2, address: "Peradeniya" },
  { id: 6, name: "Beach Cineplex", districtId: 3, address: "Galle Fort" },
  { id: 7, name: "Heritage Theater", districtId: 3, address: "Unawatuna" },
  { id: 8, name: "Negombo Grand", districtId: 4, address: "Negombo Beach" },
  { id: 9, name: "Ancient Cinema", districtId: 5, address: "Anuradhapura City" },
  { id: 10, name: "Northern Theater", districtId: 6, address: "Jaffna Central" }
]

const generateSeats = (): Seat[] => {
  const seats: Seat[] = []
  const rows = ['A', 'B', 'C', 'D', 'E', 'F']
  rows.forEach(row => {
    for (let i = 1; i <= 10; i++) {
      seats.push({
        id: `${row}${i}`,
        row,
        number: i,
        available: Math.random() > 0.3,
        price: 12
      })
    }
  })
  return seats
}

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'movie' | 'theater' | 'seats' | 'reservation' | 'confirmation'>('home')
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null)
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
  const [reservation, setReservation] = useState<Reservation>({ name: '', email: '', phone: '' })

  const seats = generateSeats()

  const selectMovie = (movie: Movie) => {
    setSelectedMovie(movie)
    setCurrentPage('movie')
  }

  const proceedToTheaterSelection = () => {
    setCurrentPage('theater')
  }

  const selectShowtime = (showtime: Showtime) => {
    setSelectedShowtime(showtime)
    setCurrentPage('seats')
  }

  const toggleSeat = (seat: Seat) => {
    if (!seat.available) return
    setSelectedSeats(prev =>
      prev.find(s => s.id === seat.id)
        ? prev.filter(s => s.id !== seat.id)
        : [...prev, seat]
    )
  }

  const proceedToReservation = () => {
    setCurrentPage('reservation')
  }

  const submitReservation = () => {
    setCurrentPage('confirmation')
  }

  const reset = () => {
    setCurrentPage('home')
    setSelectedMovie(null)
    setSelectedShowtime(null)
    setSelectedSeats([])
    setReservation({ name: '', email: '', phone: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">🎬 CineReserve</h1>
            {currentPage !== 'home' && (
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                ← Back to Movies
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && (
          <MovieList movies={movies} onSelectMovie={selectMovie} />
        )}
        {currentPage === 'movie' && selectedMovie && (
          <MovieDetails movie={selectedMovie} onProceed={proceedToTheaterSelection} />
        )}
        {currentPage === 'theater' && (
          <DistrictAndTheaterSelection districts={districts} theaters={theaters} showtimes={showtimes} onSelectShowtime={selectShowtime} />
        )}
        {currentPage === 'seats' && (
          <SeatSelection seats={seats} selectedSeats={selectedSeats} onToggleSeat={toggleSeat} onProceed={proceedToReservation} />
        )}
        {currentPage === 'reservation' && (
          <ReservationForm reservation={reservation} setReservation={setReservation} onSubmit={submitReservation} />
        )}
        {currentPage === 'confirmation' && selectedMovie && selectedShowtime && (
          <Confirmation movie={selectedMovie} showtime={selectedShowtime} seats={selectedSeats} reservation={reservation} onReset={reset} />
        )}
      </main>
    </div>
  )
}

export default App
