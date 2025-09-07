import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from '../../components/shared/Header';
import Footer from '../../components/shared/Footer';
import AddContentModal from './components/AddContentModal';
import MyListTabs from './components/MyListTabs';
import MyListGrid from './components/MyListGrid';
import MyListView from './components/MyListView';
import MyListPageHeader from './components/MyListPageHeader';
import useMockMovieData from '../home/hooks/mockMovieData';

const STORAGE_KEY = 'userMovieList';

const MyList = () => {
  const [activeTab, setActiveTab] = useState('Plan to Watch');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [addModalOpen, setAddModalOpen] = useState(false);
  
  // Get movie data from home page
  const movieData = useMockMovieData();

  // User's movie list - stored in localStorage
  const [userMovieList, setUserMovieList] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          movieId: 1, // Reference to movie ID from home page data
          status: 'Watching',
          addedDate: new Date().toISOString()
        },
        {
          id: 2,
          movieId: 3,
          status: 'Plan to Watch',
          addedDate: new Date().toISOString()
        },
        {
          id: 3,
          movieId: 5,
          status: 'Watched',
          addedDate: new Date().toISOString()
        }
      ];
    } catch (error) {
      console.error('Error loading user movie list:', error);
      return [];
    }
  });

  // Save to localStorage whenever userMovieList changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userMovieList));
    } catch (error) {
      console.error('Error saving user movie list:', error);
    }
  }, [userMovieList]);

  // Memoized filtered items based on active tab
  const filteredItems = useMemo(() => 
    userMovieList.filter(item => item.status === activeTab),
    [userMovieList, activeTab]
  );

  // Memoized tab counts
  const tabCounts = useMemo(() => ({
    'Plan to Watch': userMovieList.filter(item => item.status === 'Plan to Watch').length,
    'Watching': userMovieList.filter(item => item.status === 'Watching').length,
    'Watched': userMovieList.filter(item => item.status === 'Watched').length,
  }), [userMovieList]);

  // Handle adding new content
  const handleAddContent = useCallback((newMovie) => {
    // Check for duplicates
    const isDuplicate = userMovieList.some(item => item.movieId === newMovie.id);
    if (isDuplicate) {
      alert('Film ini sudah ada dalam daftar Anda!');
      return;
    }

    const newItem = {
      id: Date.now(), // Simple ID generation
      movieId: newMovie.id,
      status: newMovie.status,
      addedDate: new Date().toISOString()
    };
    
    setUserMovieList(prev => [...prev, newItem]);
  }, [userMovieList]);

  // Handle status change
  const handleStatusChange = useCallback((itemId, newStatus) => {
    setUserMovieList(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, status: newStatus }
          : item
      )
    );
  }, []);

  // Handle remove item
  const handleRemoveItem = useCallback((itemId) => {
    setUserMovieList(prev => prev.filter(item => item.id !== itemId));
  }, []);

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    setAddModalOpen(false);
  }, []);

  return (
    <div className="bg-[#181A1C] text-white font-[Lato] min-h-screen">
      <Header />
      
      {/* Page Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-20 py-6 md:py-8">
        <MyListPageHeader 
          onAddClick={() => setAddModalOpen(true)}
          viewMode={viewMode}
          onViewChange={setViewMode}
        />

        {/* Tabs */}
        <MyListTabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabCounts={tabCounts}
        />

        {/* Content */}
        {viewMode === 'grid' ? (
          <MyListGrid 
            filteredItems={filteredItems}
            onStatusChange={handleStatusChange}
            onRemove={handleRemoveItem}
          />
        ) : (
          <MyListView 
            filteredItems={filteredItems}
            onStatusChange={handleStatusChange}
            onRemove={handleRemoveItem}
          />
        )}
      </div>

      <Footer />

      {/* Modals */}
      <AddContentModal
        isOpen={addModalOpen}
        onClose={handleCloseModal}
        onAdd={handleAddContent}
        userMovieList={userMovieList}
      />
    </div>
  );
};

export default MyList;
