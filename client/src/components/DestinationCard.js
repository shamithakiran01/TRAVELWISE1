import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaStar, FaCalendarAlt, FaDollarSign } from 'react-icons/fa';
import styled from 'styled-components';

const Card = styled(motion.div)`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  height: 250px;
  position: relative;
  overflow: hidden;
`;

const Image = styled.div`
  height: 100%;
  background: ${props => `url(${props.image})`};
  background-size: cover;
  background-position: center;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const PriceTag = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const CategoryBadge = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1e293b;
  line-height: 1.3;
`;

const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
  color: #64748b;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const Description = styled.p`
  color: #64748b;
  margin-bottom: 1rem;
  line-height: 1.5;
  font-size: 0.9rem;
`;

const Amenities = styled.div`
  margin-bottom: 1rem;
  font-size: 0.85rem;
  color: #64748b;
`;

const ViewButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    transform: translateY(-2px);
  }
`;

const DestinationCard = ({ destination, index }) => {
  return (
    <Card
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <ImageContainer>
        <Image image={destination.image} />
        <PriceTag>
          <FaDollarSign />
          {destination.price}
        </PriceTag>
        <CategoryBadge>
          {destination.category}
        </CategoryBadge>
      </ImageContainer>
      
      <Content>
        <Title>{destination.name}</Title>
        
        <Location>
          <FaMapMarkerAlt />
          {destination.location.city}, {destination.location.country}
        </Location>
        
        <Rating>
          <FaStar style={{ color: '#fbbf24' }} />
          <span style={{ fontWeight: '600' }}>{Number(destination.rating || 0).toFixed(1)}</span>
          <span>({destination.reviews?.length ?? 0} reviews)</span>
        </Rating>
        
        <InfoGrid>
          <InfoItem>
            <FaCalendarAlt />
            <span>{destination.duration} days</span>
          </InfoItem>
          <InfoItem>
            <FaStar style={{ color: '#fbbf24' }} />
            <span>{Number(destination.rating || 0).toFixed(1)} rating</span>
          </InfoItem>
        </InfoGrid>
        
        <Description>
          {(destination.description || '').substring(0, 120)}...
        </Description>
        
        <Amenities>
          <strong>Amenities:</strong> {(destination.amenities?.slice(0, 3) || []).join(', ')}
          {(destination.amenities?.length || 0) > 3 && '...'}
        </Amenities>
        
        <ViewButton to={`/destinations/${destination._id}`}>
          View Details
        </ViewButton>
      </Content>
    </Card>
  );
};

export default DestinationCard; 