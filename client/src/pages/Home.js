import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaSearch, FaArrowRight, FaGlobe, FaUsers, FaShieldAlt, FaHeart } from 'react-icons/fa';
import styled from 'styled-components';
import DestinationCard from '../components/DestinationCard';

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%),
              url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  margin-top: -80px;
  padding-top: 80px;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  color: white;
`;

const HeroTitle = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const SearchSection = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;
`;

const SearchForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 1rem;
  align-items: end;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SearchInput = styled.input`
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

const SearchButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Section = styled.section`
  padding: 4rem 0;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1e293b;
`;

const SectionSubtitle = styled.p`
  text-align: center;
  font-size: 1.1rem;
  color: #64748b;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const DestinationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
  font-size: 2rem;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Home = () => {
  const [featuredDestinations, setFeaturedDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedDestinations = async () => {
      try {
        const response = await axios.get('/api/destinations?featured=true&limit=6');
        setFeaturedDestinations(response.data);
      } catch (error) {
        console.error('Error fetching destinations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedDestinations();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to destinations page with search
    const searchParams = new URLSearchParams();
    if (e.target.elements.destination?.value) {
      searchParams.set('search', e.target.elements.destination.value);
    }
    if (e.target.elements.date?.value) {
      searchParams.set('date', e.target.elements.date.value);
    }
    window.location.href = `/destinations?${searchParams.toString()}`;
  };

  return (
    <div>
      <HeroSection>
        <HeroContent>
          <HeroTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Discover Your Next Adventure
          </HeroTitle>
          <HeroSubtitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Explore breathtaking destinations, create unforgettable memories, and embark on journeys that will change your life forever.
          </HeroSubtitle>
          
          <SearchSection
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <SearchForm onSubmit={handleSearch}>
              <SearchInput
                type="text"
                name="destination"
                placeholder="Where do you want to go?"
                required
              />
              <SearchInput
                type="date"
                name="date"
                placeholder="When?"
                required
              />
              <SearchButton type="submit">
                <FaSearch /> Search
              </SearchButton>
            </SearchForm>
          </SearchSection>
        </HeroContent>
      </HeroSection>

      <Section>
        <div className="container">
          <SectionTitle>Featured Destinations</SectionTitle>
          <SectionSubtitle>
            Handpicked destinations that will inspire your next journey
          </SectionSubtitle>
          
          {loading ? (
            <div className="text-center">Loading destinations...</div>
          ) : (
            featuredDestinations.length > 0 && (
              <DestinationsGrid>
                {featuredDestinations.map((destination, index) => (
                  <DestinationCard
                    key={destination._id}
                    destination={destination}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  />
                ))}
              </DestinationsGrid>
            )
          )}
        </div>
      </Section>

      <Section style={{ background: '#f8fafc' }}>
        <div className="container">
          <SectionTitle>Why Choose TravelWise?</SectionTitle>
          <SectionSubtitle>
            We're committed to making your travel experience exceptional
          </SectionSubtitle>
          
          <FeaturesGrid>
            <FeatureCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <FeatureIcon>
                <FaGlobe />
              </FeatureIcon>
              <h3>Global Destinations</h3>
              <p>Explore thousands of destinations across the globe, from hidden gems to popular hotspots.</p>
            </FeatureCard>
            
            <FeatureCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <FeatureIcon>
                <FaUsers />
              </FeatureIcon>
              <h3>Expert Guidance</h3>
              <p>Get personalized recommendations and expert advice from our travel specialists.</p>
            </FeatureCard>
            
            <FeatureCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <FeatureIcon>
                <FaShieldAlt />
              </FeatureIcon>
              <h3>Safe & Secure</h3>
              <p>Your safety and security are our top priorities with comprehensive travel protection.</p>
            </FeatureCard>
            
            <FeatureCard
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <FeatureIcon>
                <FaHeart />
              </FeatureIcon>
              <h3>Unforgettable Experiences</h3>
              <p>Create memories that last a lifetime with our carefully curated travel experiences.</p>
            </FeatureCard>
          </FeaturesGrid>
        </div>
      </Section>

      <Section>
        <div className="container text-center">
          <SectionTitle>Ready to Start Your Journey?</SectionTitle>
          <SectionSubtitle>
            Join thousands of travelers who have discovered amazing destinations with us
          </SectionSubtitle>
          <CTAButton to="/destinations">
            Explore All Destinations <FaArrowRight />
          </CTAButton>
        </div>
      </Section>
    </div>
  );
};

export default Home; 