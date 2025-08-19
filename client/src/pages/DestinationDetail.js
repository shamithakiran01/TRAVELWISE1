import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaStar,
  FaCalendarAlt,
  FaUsers,
  FaGlobe,
  FaHeart,
  FaShare,
  FaWifi,
  FaParking,
  FaUtensils,
  FaSwimmingPool,
  FaSpa,
  FaDumbbell,
  FaCar,
  FaShieldAlt
} from 'react-icons/fa';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem 0;
  margin-top: 80px;
  background: #f8fafc;
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const HeroSection = styled.div`
  margin-bottom: 3rem;
`;

const ImageGallery = styled.div`
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

const MainImage = styled.div`
  height: 500px;
  background: ${props => `url(${props.image})`};
  background-size: cover;
  background-position: center;
  position: relative;
`;

const ImageOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 3rem 2rem 2rem;
`;

const DestinationTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const LocationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  opacity: 0.9;
`;

const ActionButtons = styled.div`
  position: absolute;
  top: 2rem;
  right: 2rem;
  display: flex;
  gap: 1rem;
`;

const ActionButton = styled.button`
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #374151;

  &:hover {
    background: white;
    transform: scale(1.1);
  }
`;

const InfoSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const QuickInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const PriceCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  border: 2px solid #667eea;
`;

const PriceAmount = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 0.5rem;
`;

const PricePer = styled.div`
  color: #64748b;
  margin-bottom: 1.5rem;
`;

const BookButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
`;

const InfoCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const InfoIcon = styled.div`
  width: 50px;
  height: 50px;
  background: #f1f5f9;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #667eea;
  font-size: 1.2rem;
`;

const InfoContent = styled.div``;

const InfoLabel = styled.div`
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 0.25rem;
`;

const InfoValue = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e293b;
`;

const DetailsSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: #374151;
  margin-bottom: 2rem;
`;

const AmenitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const AmenityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 12px;
  font-weight: 500;
  color: #374151;
`;

const AmenityIcon = styled.div`
  color: #667eea;
  font-size: 1.1rem;
`;

const ReviewsSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const ReviewItem = styled.div`
  border-bottom: 1px solid #e2e8f0;
  padding: 1.5rem 0;

  &:last-child {
    border-bottom: none;
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const ReviewRating = styled.div`
  display: flex;
  gap: 0.25rem;
  color: #fbbf24;
`;

const ReviewDate = styled.div`
  color: #64748b;
  font-size: 0.9rem;
`;

const ReviewText = styled.p`
  color: #374151;
  line-height: 1.6;
`;

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock destination data
  const mockDestination = {
    _id: id,
    name: "Bali Paradise Resort",
    location: { city: "Bali", country: "Indonesia" },
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 180,
    rating: 4.9,
    duration: 7,
    category: "Beach",
    description: "Experience the ultimate tropical paradise with pristine beaches, lush landscapes, and world-class hospitality. Bali offers a perfect blend of natural beauty, rich culture, and modern amenities. From the iconic rice terraces of Tegalalang to the spiritual temples of Ubud, every moment in Bali is filled with wonder and discovery. Enjoy world-class surfing, traditional Balinese massages, and authentic Indonesian cuisine while staying in luxurious accommodations that blend seamlessly with the natural environment.",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Parking", "Gym", "Car Rental", "Security"],
    reviews: [
      {
        rating: 5,
        text: "Absolutely breathtaking! The resort exceeded all our expectations. The staff was incredibly friendly and the facilities were top-notch.",
        date: "2024-01-15"
      },
      {
        rating: 5,
        text: "Perfect location with stunning ocean views. The rooms were spacious and clean, and the food was delicious. Highly recommend!",
        date: "2024-01-10"
      },
      {
        rating: 4,
        text: "Beautiful resort with great amenities. The only minor issue was the WiFi speed in our room, but everything else was perfect.",
        date: "2024-01-05"
      }
    ]
  };

  const handleBooking = () => {
    navigate(`/book/${id}`);
  };

  const getAmenityIcon = (amenity) => {
    const iconMap = {
      'WiFi': FaWifi,
      'Parking': FaParking,
      'Restaurant': FaUtensils,
      'Pool': FaSwimmingPool,
      'Spa': FaSpa,
      'Gym': FaDumbbell,
      'Car Rental': FaCar,
      'Security': FaShieldAlt
    };
    return iconMap[amenity] || FaStar;
  };

  return (
    <Container>
      <Content>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <HeroSection>
            <ImageGallery>
              <MainImage image={mockDestination.image} />
              <ImageOverlay>
                <DestinationTitle>{mockDestination.name}</DestinationTitle>
                <LocationInfo>
                  <FaMapMarkerAlt />
                  {mockDestination.location.city}, {mockDestination.location.country}
                </LocationInfo>
              </ImageOverlay>
              <ActionButtons>
                <ActionButton>
                  <FaHeart />
                </ActionButton>
                <ActionButton>
                  <FaShare />
                </ActionButton>
              </ActionButtons>
            </ImageGallery>

            <InfoSection>
              <QuickInfo>
                <PriceCard>
                  <PriceAmount>${mockDestination.price}</PriceAmount>
                  <PricePer>per person</PricePer>
                  <BookButton onClick={handleBooking}>
                    Book Now
                  </BookButton>
                </PriceCard>

                <InfoCard>
                  <InfoIcon>
                    <FaStar />
                  </InfoIcon>
                  <InfoContent>
                    <InfoLabel>Rating</InfoLabel>
                    <InfoValue>{mockDestination.rating.toFixed(1)} / 5.0</InfoValue>
                  </InfoContent>
                </InfoCard>

                <InfoCard>
                  <InfoIcon>
                    <FaCalendarAlt />
                  </InfoIcon>
                  <InfoContent>
                    <InfoLabel>Duration</InfoLabel>
                    <InfoValue>{mockDestination.duration} days</InfoValue>
                  </InfoContent>
                </InfoCard>

                <InfoCard>
                  <InfoIcon>
                    <FaUsers />
                  </InfoIcon>
                  <InfoContent>
                    <InfoLabel>Reviews</InfoLabel>
                    <InfoValue>{mockDestination.reviews.length} reviews</InfoValue>
                  </InfoContent>
                </InfoCard>

                <InfoCard>
                  <InfoIcon>
                    <FaGlobe />
                  </InfoIcon>
                  <InfoContent>
                    <InfoLabel>Category</InfoLabel>
                    <InfoValue>{mockDestination.category}</InfoValue>
                  </InfoContent>
                </InfoCard>
              </QuickInfo>

              <div>
                <DetailsSection>
                  <SectionTitle>
                    <FaMapMarkerAlt />
                    About {mockDestination.name}
                  </SectionTitle>
                  <Description>{mockDestination.description}</Description>

                  <SectionTitle>
                    <FaStar />
                    Amenities
                  </SectionTitle>
                  <AmenitiesGrid>
                    {mockDestination.amenities.map((amenity, index) => {
                      const IconComponent = getAmenityIcon(amenity);
                      return (
                        <AmenityItem key={index}>
                          <AmenityIcon>
                            <IconComponent />
                          </AmenityIcon>
                          <span>{amenity}</span>
                        </AmenityItem>
                      );
                    })}
                  </AmenitiesGrid>
                </DetailsSection>

                <ReviewsSection>
                  <SectionTitle>
                    <FaStar />
                    Reviews ({mockDestination.reviews.length})
                  </SectionTitle>
                  {mockDestination.reviews.length > 0 ? (
                    mockDestination.reviews.map((review, index) => (
                      <ReviewItem key={index}>
                        <ReviewHeader>
                          <ReviewRating>
                            {[...Array(5)].map((_, i) => (
                              <FaStar key={i} style={{ color: i < review.rating ? '#fbbf24' : '#e2e8f0' }} />
                            ))}
                          </ReviewRating>
                          <ReviewDate>{new Date(review.date).toLocaleDateString()}</ReviewDate>
                        </ReviewHeader>
                        <ReviewText>{review.text}</ReviewText>
                      </ReviewItem>
                    ))
                  ) : (
                    <p style={{ color: '#64748b', fontStyle: 'italic' }}>No reviews yet. Be the first to review this destination!</p>
                  )}
                </ReviewsSection>
              </div>
            </InfoSection>
          </HeroSection>
        </motion.div>
      </Content>
    </Container>
  );
};

export default DestinationDetail; 