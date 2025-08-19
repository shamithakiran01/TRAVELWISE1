import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem 0;
  margin-top: 80px;
`;

const Content = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #64748b;
  margin-bottom: 2rem;
`;

const Bookings = () => {
  return (
    <Container>
      <Content>
        <Title>My Bookings</Title>
        <Subtitle>Coming soon! This page will show all your travel bookings and reservations.</Subtitle>
        <p>Features to be implemented:</p>
        <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
          <li>List of all bookings</li>
          <li>Booking status tracking</li>
          <li>Booking details view</li>
          <li>Cancel/modify bookings</li>
          <li>Booking history</li>
          <li>Download booking confirmations</li>
        </ul>
      </Content>
    </Container>
  );
};

export default Bookings; 