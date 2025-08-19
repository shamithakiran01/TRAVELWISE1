import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import styled from 'styled-components';
import DestinationCard from '../components/DestinationCard';

const DestinationsContainer = styled.div`
  padding: 2rem 0;
  margin-top: 80px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;

  h1 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.1rem;
    color: #64748b;
    max-width: 600px;
    margin: 0 auto;
  }
`;

const FiltersSection = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const SearchBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const FilterButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  border: 2px solid ${props => props.active ? '#667eea' : '#e2e8f0'};
  background: ${props => props.active ? '#667eea' : 'white'};
  color: ${props => props.active ? 'white' : '#64748b'};
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.875rem;

  &:hover {
    border-color: #667eea;
    background: ${props => props.active ? '#667eea' : '#f8fafc'};
  }
`;

const DestinationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 3rem;
  color: #64748b;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: #64748b;

  h3 {
    margin-bottom: 1rem;
    color: #1e293b;
  }
`;

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('name');
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = ['Beach', 'Mountain', 'City', 'Cultural', 'Adventure', 'Relaxation'];

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) {
      setSelectedCategory(category);
    }
    if (search) {
      setSearchTerm(search);
    }
  }, [searchParams]);

  // No backend calls: we only use local mock data below

  const handleSearch = (e) => {
    e.preventDefault();
    const next = {};
    if (selectedCategory) next.category = selectedCategory;
    if (searchTerm) next.search = searchTerm;
    setSearchParams(next);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setPriceRange({ min: '', max: '' });
    setSortBy('name');
    setSelectedCategory('');
    setSearchParams({});
  };

  const handleCategoryFilter = (category) => {
    if (selectedCategory === category) {
      setSelectedCategory('');
      setSearchParams({});
    } else {
      setSelectedCategory(category);
      setSearchParams({ category });
    }
  };

  // Mock destinations data
  const mockDestinations = [
    {
      _id: '1',
      name: 'Bali Paradise Resort',
      location: { city: 'Bali', country: 'Indonesia' },
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      price: 180,
      rating: 4.9,
      duration: 7,
      category: 'Beach',
      featured: true,
      description: 'Experience the ultimate tropical paradise with pristine beaches, lush landscapes, and world-class hospitality.',
      amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Parking', 'Gym'],
      reviews: [
        { rating: 5, text: 'Absolutely amazing!', date: '2024-01-15' },
        { rating: 5, text: 'Perfect vacation spot!', date: '2024-01-10' },
        { rating: 4, text: 'Great experience overall', date: '2024-01-05' }
      ]
    },
    {
      _id: '2',
      name: 'Swiss Alpine Adventure',
      location: { city: 'Zermatt', country: 'Switzerland' },
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      price: 320,
      rating: 4.8,
      duration: 5,
      category: 'Mountain',
      featured: true,
      description: 'Discover the majestic Swiss Alps with breathtaking mountain views, skiing, and charming alpine villages.',
      amenities: ['Skiing', 'Mountain Views', 'Restaurant', 'Bar', 'Spa', 'WiFi'],
      reviews: [
        { rating: 5, text: 'Breathtaking views!', date: '2024-01-12' },
        { rating: 4, text: 'Excellent skiing experience', date: '2024-01-08' },
        { rating: 5, text: 'Highly recommended!', date: '2024-01-03' }
      ]
    },
    {
      _id: '3',
      name: 'Tokyo Urban Explorer',
      location: { city: 'Tokyo', country: 'Japan' },
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      price: 250,
      rating: 4.7,
      duration: 6,
      category: 'City',
      featured: false,
      description: 'Immerse yourself in the vibrant culture of Tokyo with its modern technology and traditional heritage.',
      amenities: ['WiFi', 'Metro Access', 'Restaurants', 'Shopping', 'Cultural Tours', '24/7 Convenience'],
      reviews: [
        { rating: 4, text: 'Fascinating city!', date: '2024-01-14' },
        { rating: 5, text: 'Amazing food and culture', date: '2024-01-09' },
        { rating: 4, text: 'Great urban experience', date: '2024-01-04' }
      ]
    },
    {
      _id: '4',
      name: 'Santorini Sunset Views',
      location: { city: 'Santorini', country: 'Greece' },
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      price: 280,
      rating: 4.9,
      duration: 8,
      category: 'Island',
      featured: true,
      description: 'Witness the most beautiful sunsets in the world from the iconic white-washed buildings of Santorini.',
      amenities: ['Sunset Views', 'Beach Access', 'Restaurant', 'Pool', 'WiFi', 'Air Conditioning'],
      reviews: [
        { rating: 5, text: 'Most beautiful sunsets ever!', date: '2024-01-13' },
        { rating: 5, text: 'Romantic paradise!', date: '2024-01-07' },
        { rating: 4, text: 'Stunning island beauty', date: '2024-01-02' }
      ]
    },
    {
      _id: '5',
      name: 'New York City Lights',
      location: { city: 'New York', country: 'USA' },
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      price: 350,
      rating: 4.6,
      duration: 4,
      category: 'City',
      featured: false,
      description: 'Experience the city that never sleeps with its iconic skyline, Broadway shows, and diverse culture.',
      amenities: ['Broadway Shows', 'Subway Access', 'Restaurants', 'Shopping', 'WiFi', '24/7 City Life'],
      reviews: [
        { rating: 4, text: 'Exciting city life!', date: '2024-01-11' },
        { rating: 5, text: 'Broadway was incredible!', date: '2024-01-06' },
        { rating: 4, text: 'Great urban adventure', date: '2024-01-01' }
      ]
    },
    {
      _id: '6',
      name: 'Machu Picchu Trek',
      location: { city: 'Cusco', country: 'Peru' },
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
      price: 420,
      rating: 4.8,
      duration: 10,
      category: 'Adventure',
      featured: true,
      description: 'Embark on an unforgettable journey to the ancient Incan citadel high in the Andes Mountains.',
      amenities: ['Guided Tours', 'Mountain Views', 'Cultural Experience', 'Accommodation', 'Meals', 'Transportation'],
      reviews: [
        { rating: 5, text: 'Unforgettable adventure!', date: '2024-01-16' },
        { rating: 5, text: 'Ancient wonder of the world!', date: '2024-01-12' },
        { rating: 4, text: 'Challenging but rewarding', date: '2024-01-08' }
      ]
    }
  ];

  const filteredDestinations = mockDestinations
    .filter(destination => {
      // Search term filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = 
          destination.name.toLowerCase().includes(searchLower) ||
          destination.location.city.toLowerCase().includes(searchLower) ||
          destination.location.country.toLowerCase().includes(searchLower) ||
          destination.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Price range filter
      if (priceRange.min && destination.price < Number(priceRange.min)) return false;
      if (priceRange.max && destination.price > Number(priceRange.max)) return false;

      // Category filter (optional)
      if (selectedCategory && destination.category !== selectedCategory) return false;

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          return a.duration - b.duration;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <DestinationsContainer>
      <div className="container">
        <Header>
          <h1>Explore Destinations</h1>
          <p>Discover amazing places around the world and plan your next adventure</p>
        </Header>

        <FiltersSection>
          <SearchBar>
            <SearchInput
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
            />
            <SearchInput
              type="number"
              placeholder="Min price"
              value={priceRange.min}
              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
            />
            <SearchInput
              type="number"
              placeholder="Max price"
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
            />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '1rem' }}
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="rating">Sort by Rating</option>
              <option value="duration">Sort by Duration</option>
            </select>
            <button className="btn btn-primary" onClick={handleSearch}>
              <FaSearch /> Search
            </button>
            <button 
              className="btn btn-outline" 
              onClick={clearSearch}
              style={{ marginLeft: '0.5rem' }}
            >
              Clear
            </button>
          </SearchBar>

          <FilterButtons>
            <FilterButton
              active={selectedCategory === ''}
              onClick={() => handleCategoryFilter('')}
            >
              <FaTimes /> All
            </FilterButton>
            {categories.map(category => (
              <FilterButton
                key={category}
                active={selectedCategory === category}
                onClick={() => handleCategoryFilter(category)}
              >
                <FaFilter /> {category}
              </FilterButton>
            ))}
          </FilterButtons>
        </FiltersSection>

        {filteredDestinations.length === 0 ? (
          <NoResults>
            <h3>No destinations found</h3>
            <p>Try adjusting your search criteria or browse all destinations</p>
          </NoResults>
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '2rem', color: '#64748b' }}>
              <p>Found {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''}</p>
            </div>
            <DestinationsGrid>
              {filteredDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination._id}
                  destination={destination}
                  index={index}
                />
              ))}
            </DestinationsGrid>
          </>
        )}
      </div>
    </DestinationsContainer>
  );
};

export default Destinations; 