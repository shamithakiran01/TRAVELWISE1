import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  padding: 2rem 0;
  margin-top: 80px;
`;

const Content = styled.div`
  max-width: 800px;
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

const Profile = () => {
  return (
    <Container>
      <Content>
        <Title>User Profile</Title>
        <Subtitle>Coming soon! This page will allow users to manage their account settings.</Subtitle>
        <p>Features to be implemented:</p>
        <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
          <li>Personal information editing</li>
          <li>Profile picture upload</li>
          <li>Password change</li>
          <li>Travel preferences</li>
          <li>Account settings</li>
          <li>Booking history</li>
        </ul>
      </Content>
    </Container>
  );
};

export default Profile; 