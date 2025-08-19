import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaUser, 
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaCreditCard,
  FaArrowLeft,
  FaCheckCircle,
  FaEnvelope
} from 'react-icons/fa';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
// Initialize EmailJS with your public key to avoid auth issues
emailjs.init('9pB5RNqR7bOHijqVy');

const Container = styled.div`
  padding: 2rem 0;
  margin-top: 80px;
  background: #f8fafc;
  min-height: 100vh;
`;

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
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

const BackButton = styled.button`
  background: none;
  border: none;
  color: #667eea;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #5a67d8;
  }
`;

const FormCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  resize: vertical;
  min-height: 100px;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const DateInputs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const DestinationInfo = styled.div`
  background: #f8fafc;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border: 1px solid #e2e8f0;
  text-align: center;
`;

const DestinationImage = styled.div`
  height: 200px;
  background: ${props => `url(${props.image})`};
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

const DestinationName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

const DestinationLocation = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 1rem;
  margin-bottom: 1rem;
`;

const PriceBreakdown = styled.div`
  border-top: 1px solid #e2e8f0;
  padding-top: 1.5rem;
  margin-top: 1.5rem;
`;

const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  font-size: 1rem;
`;

const TotalPrice = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  border-top: 2px solid #e2e8f0;
  padding-top: 1rem;
  margin-top: 1rem;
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
  margin-top: 1.5rem;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  background: #d1fae5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
`;

const EmailSection = styled.div`
  background: #f0f9ff;
  border: 1px solid #0ea5e9;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const EmailTitle = styled.h3`
  color: #0c4a6e;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const EmailText = styled.p`
  color: #0369a1;
  font-size: 0.9rem;
  margin: 0;
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid #ffffff;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s ease-in-out infinite;
  margin-right: 0.5rem;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const BookingForm = () => {
  const { destinationId } = useParams();
  const navigate = useNavigate();
  
  // Mock destination data (in real app, this would come from props or context)
  const mockDestination = {
    id: destinationId,
    name: "Bali Paradise Resort",
    location: { city: "Bali", country: "Indonesia" },
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 180,
    rating: 4.9,
    duration: 7
  };
  
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    numberOfPeople: 1,
    contactInfo: {
      name: '',
      email: '',
      phone: ''
    },
    specialRequests: ''
  });

  const [calculatedPrice, setCalculatedPrice] = useState(0);
  const [days, setDays] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // Calculate price when dates or people change
  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      if (daysDiff > 0) {
        setDays(daysDiff);
        const totalPrice = mockDestination.price * formData.numberOfPeople * daysDiff;
        setCalculatedPrice(totalPrice);
      } else {
        setDays(0);
        setCalculatedPrice(0);
      }
    }
  }, [formData.startDate, formData.endDate, formData.numberOfPeople]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const sendConfirmationEmail = async (bookingData) => {
    try {
      // EmailJS configuration - you'll need to set these up
      const templateParams = {
        to_name: bookingData.contactInfo.name,
        to_email: bookingData.contactInfo.email,
        reply_to: bookingData.contactInfo.email,
        destination_name: mockDestination.name,
        start_date: new Date(bookingData.startDate).toLocaleDateString(),
        end_date: new Date(bookingData.endDate).toLocaleDateString(),
        number_of_people: bookingData.numberOfPeople,
        total_price: `$${calculatedPrice}`,
        special_requests: bookingData.specialRequests || 'None',
        booking_number: `BK${Date.now().toString().slice(-6)}`
      };

      // Send email using EmailJS
      const result = await emailjs.send(
        'service_e2qedjm', // Replace with your EmailJS service ID
        'template_hr5h9du', // Replace with your EmailJS template ID
        templateParams,
        '9pB5RNqR7bOHijqVy' // Replace with your EmailJS public key
      );
      console.log('EmailJS result:', result.status, result.text);

      setEmailSent(true);
      return true;
    } catch (error) {
      console.error('Email sending failed:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (days <= 0) {
      alert('Please select valid travel dates');
      return;
    }

    setIsSending(true);

    try {
      // Prepare booking data
      const bookingData = {
        destination: mockDestination.name,
        ...formData,
        totalPrice: calculatedPrice,
        bookingNumber: `BK${Date.now().toString().slice(-6)}`
      };

      // Send confirmation email
      const emailSuccess = await sendConfirmationEmail(bookingData);
      if (!emailSuccess) {
        alert('We could not send your confirmation email. Please check your email address and try again.');
        return;
      }

      // Show success message only on success
      setIsSubmitted(true);
      
      // Log booking data (in real app, you would send this to your backend)
      console.log('Booking submitted:', bookingData);

      // Reset form after 5 seconds and redirect
      setTimeout(() => {
        setIsSubmitted(false);
        setIsSending(false);
        setEmailSent(false);
        navigate('/destinations');
      }, 5000);

    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Container>
      <Content>
        <Header>
          <BackButton onClick={() => navigate(-1)}>
            <FaArrowLeft />
            Back to Destination
          </BackButton>
          <Title>Book Your Trip</Title>
          <Subtitle>Complete your booking for {mockDestination.name}</Subtitle>
        </Header>

        <FormCard>
          <form onSubmit={handleSubmit}>
            {isSubmitted && (
              <SuccessMessage>
                <FaCheckCircle />
                {emailSent 
                  ? 'Booking confirmed! Check your email for confirmation details.'
                  : 'Booking submitted successfully! Redirecting to destinations...'
                }
              </SuccessMessage>
            )}

            {emailSent && (
              <EmailSection>
                <EmailTitle>
                  <FaEnvelope />
                  Confirmation Email Sent!
                </EmailTitle>
                <EmailText>
                  We've sent a detailed confirmation email to {formData.contactInfo.email} 
                  with your booking information and next steps.
                </EmailText>
              </EmailSection>
            )}

            <SectionTitle>
              <FaCalendarAlt />
              Travel Dates
            </SectionTitle>
            <DateInputs>
              <FormGroup>
                <Label>Start Date</Label>
                <Input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label>End Date</Label>
                <Input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </FormGroup>
            </DateInputs>

            <FormGroup>
              <Label>Number of Travelers</Label>
              <Select
                name="numberOfPeople"
                value={formData.numberOfPeople}
                onChange={handleInputChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'person' : 'people'}
                  </option>
                ))}
              </Select>
            </FormGroup>

            <SectionTitle>
              <FaUser />
              Contact Information
            </SectionTitle>
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                type="text"
                name="contactInfo.name"
                value={formData.contactInfo.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Email Address</Label>
              <Input
                type="email"
                name="contactInfo.email"
                value={formData.contactInfo.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Phone Number</Label>
              <Input
                type="tel"
                name="contactInfo.phone"
                value={formData.contactInfo.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Special Requests (Optional)</Label>
              <Textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                placeholder="Any special requests or requirements for your trip..."
              />
            </FormGroup>
          </form>
        </FormCard>

        <SummaryCard>
          <SectionTitle>
            <FaCreditCard />
            Booking Summary
          </SectionTitle>

          <DestinationInfo>
            <DestinationImage image={mockDestination.image} />
            <DestinationName>{mockDestination.name}</DestinationName>
            <DestinationLocation>
              <FaMapMarkerAlt />
              {mockDestination.location.city}, {mockDestination.location.country}
            </DestinationLocation>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FaStar style={{ color: '#fbbf24' }} />
              <span>{mockDestination.rating} rating</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <FaClock />
              <span>{mockDestination.duration} days recommended</span>
            </div>
          </DestinationInfo>

          <PriceBreakdown>
            <PriceRow>
              <span>Base price per person per day:</span>
              <span>${mockDestination.price}</span>
            </PriceRow>
            <PriceRow>
              <span>Number of travelers:</span>
              <span>{formData.numberOfPeople}</span>
            </PriceRow>
            <PriceRow>
              <span>Duration:</span>
              <span>{days > 0 ? `${days} days` : 'Select dates'}</span>
            </PriceRow>
            {days > 0 && (
              <PriceRow>
                <span>Subtotal:</span>
                <span>${mockDestination.price * formData.numberOfPeople * days}</span>
              </PriceRow>
            )}
            <TotalPrice>
              <span>Total Price:</span>
              <span>${calculatedPrice}</span>
            </TotalPrice>
          </PriceBreakdown>

          <BookButton
            onClick={handleSubmit}
            disabled={days <= 0 || isSending}
          >
            {isSending ? (
              <>
                <LoadingSpinner />
                Processing Booking...
              </>
            ) : (
              'Confirm Booking & Send Email'
            )}
          </BookButton>
        </SummaryCard>
      </Content>
    </Container>
  );
};

export default BookingForm; 