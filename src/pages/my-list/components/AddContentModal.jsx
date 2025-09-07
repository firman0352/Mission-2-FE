import React, { useState } from 'react';
import useMockMovieData from '../../home/hooks/mockMovieData';

const AddContentModal = ({ isOpen, onClose, onAdd, userMovieList = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [status, setStatus] = useState('Plan to Watch');
  const [showDropdown, setShowDropdown] = useState(false);

  // Get movie data from home page
  const movieData = useMockMovieData();

  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedMovie(null);
    
    if (query.length > 0) {
      // Filter out movies that are already in user's list
      const availableMovies = movieData.movies.filter(movie => 
        !userMovieList.some(userMovie => userMovie.movieId === movie.id)
      );
      
      const results = availableMovies.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
    setSearchQuery(movie.title);
    setSearchResults([]);
    setShowDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedMovie) {
      alert('Silakan pilih film dari hasil pencarian terlebih dahulu');
      return;
    }

    const newItem = {
      ...selectedMovie,
      status: status
    };
    
    onAdd(newItem);
    onClose();
    
    // Reset form
    setSearchQuery('');
    setSelectedMovie(null);
    setStatus('Plan to Watch');
    setSearchResults([]);
    setShowDropdown(false);
  };

  const handleClose = () => {
    onClose();
    // Reset form
    setSearchQuery('');
    setSelectedMovie(null);
    setStatus('Plan to Watch');
    setSearchResults([]);
    setShowDropdown(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#181A1C] border border-gray-700 rounded-xl p-4 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-white">Tambah ke Daftar</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors p-1"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Search Movie */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Cari Film atau Series *
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Ketik nama film atau series..."
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 sm:px-4 py-3 pr-10 text-white focus:border-blue-500 focus:outline-none transition-colors text-sm sm:text-base"
                required
              />
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {/* Live Search Dropdown */}
            {showDropdown && (
              <div className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-600 rounded-lg mt-1 max-h-48 sm:max-h-64 overflow-y-auto z-20 shadow-2xl">
                {searchResults.length > 0 ? (
                  // Show search results
                  searchResults.map((movie) => (
                    <button
                      key={movie.id}
                      type="button"
                      onClick={() => handleSelectMovie(movie)}
                      className="w-full p-3 sm:p-4 text-left hover:bg-gray-700 transition-colors border-b border-gray-700 last:border-b-0 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 sm:w-12 sm:h-16 rounded-md overflow-hidden flex-shrink-0">
                          <img
                            src={movie.bannerImg}
                            alt={movie.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium mb-1 text-sm sm:text-base truncate">{movie.title}</div>
                          <div className="text-gray-400 text-xs sm:text-sm flex items-center gap-2">
                            <span>{movie.rating}</span>
                            <span className="text-blue-400 text-xs uppercase bg-blue-500/20 px-1.5 sm:px-2 py-0.5 rounded">
                              {movie.type}
                            </span>
                          </div>
                          <div className="flex gap-1 mt-1">
                            {movie.isTop10 && (
                              <span className="text-xs bg-red-600 text-white px-1.5 sm:px-2 py-0.5 rounded-full">Top 10</span>
                            )}
                            {movie.isNewEpisode && (
                              <span className="text-xs bg-green-600 text-white px-1.5 sm:px-2 py-0.5 rounded-full">New</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  // No Results
                  <div className="p-4 text-center text-gray-400">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-xs sm:text-sm mb-1">
                      {searchQuery.trim() === '' 
                        ? 'Ketik untuk mencari film...' 
                        : `Tidak ada hasil untuk "${searchQuery}"`
                      }
                    </p>
                    <p className="text-xs text-gray-500">
                      {userMovieList.length === movieData.movies.length 
                        ? "Semua film sudah ada di daftar Anda"
                        : searchQuery.trim() === ''
                        ? "Mulai ketik nama film yang ingin ditambahkan"
                        : "Coba kata kunci yang berbeda"
                      }
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Selected Movie Preview */}
            {selectedMovie && (
              <div className="mt-3 p-3 bg-gray-800/50 rounded-lg border border-gray-600">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-12 sm:w-10 sm:h-14 rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src={selectedMovie.bannerImg}
                      alt={selectedMovie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium text-sm sm:text-base mb-1">{selectedMovie.title}</div>
                    <div className="text-gray-400 text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedMovie.rating}</span>
                      <span className="text-blue-400 text-xs uppercase">{selectedMovie.type}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMovie(null);
                      setSearchQuery('');
                    }}
                    className="text-gray-400 hover:text-white transition-colors p-1"
                  >
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Status Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tambah ke Daftar *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 sm:px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-colors text-sm sm:text-base"
              required
            >
              <option value="Plan to Watch">Plan to Watch</option>
              <option value="Watching">Watching</option>
              <option value="Watched">Watched</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-colors font-medium text-sm sm:text-base"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!selectedMovie}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg transition-all duration-200 font-medium transform hover:scale-105 disabled:transform-none disabled:scale-100 text-sm sm:text-base"
            >
              Tambah ke Daftar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddContentModal;
