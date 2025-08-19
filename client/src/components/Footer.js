import React from 'react';
import { Link } from 'react-router-dom';
import { FaGlobe, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  color: white;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: #667eea;
    margin-bottom: 1rem;
    font-size: 1.2rem;
    font-weight: 600;
  }

  p {
    color: #cbd5e1;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  a {
    color: #cbd5e1;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #667eea;
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  div {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #cbd5e1;
  }

  svg {
    color: #667eea;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: rgba(102, 126, 234, 0.1);
    border-radius: 50%;
    color: #667eea;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      background: #667eea;
      color: white;
      transform: translateY(-2px);
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #475569;
  padding-top: 1rem;
  text-align: center;
  color: #94a3b8;
  font-size: 0.9rem;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 1rem;

  svg {
    margin-right: 0.5rem;
    font-size: 1.8rem;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <Logo>
            <FaGlobe />
            TravelWise
          </Logo>
          <p>
            Your ultimate travel companion. Discover amazing destinations, 
            book unforgettable trips, and create memories that last a lifetime.
          </p>
          <SocialLinks>
            <a href="#" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <h3>Quick Links</h3>
          <FooterLinks>
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">FAQ</Link>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <h3>Destinations</h3>
          <FooterLinks>
            <Link to="/destinations?category=Beach">Beach Getaways</Link>
            <Link to="/destinations?category=Mountain">Mountain Adventures</Link>
            <Link to="/destinations?category=City">City Breaks</Link>
            <Link to="/destinations?category=Cultural">Cultural Tours</Link>
            <Link to="/destinations?category=Adventure">Adventure Trips</Link>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <h3>Contact Info</h3>
          <ContactInfo>
            <div>
              <FaMapMarkerAlt />
              <span>123 Travel Street, Adventure City, AC 12345</span>
            </div>
            <div>
              <FaPhone />
              <span>+1 (555) 123-4567</span>
            </div>
            <div>
              <FaEnvelope />
              <span>info@travelwise.com</span>
            </div>
          </ContactInfo>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <div className="container">
          <p>&copy; 2024 TravelWise. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer; 