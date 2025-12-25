import React from 'react';
import styled from 'styled-components';
import loc1 from './../../assets/Slider1.avif';
import loc2 from './../../assets/slider2.avif';
import loc3 from './../../assets/slider2.avif';
import loc4 from './../../assets/slider2.avif';
import loc5 from './../../assets/slider2.avif';

const locations = [
  {
    image: loc1,
    address: '123 MG Road, Indiranagar, Bangalore, Karnataka - 560038',
  },
  {
    image: loc2,
    address: '45 Park Street, Sector 5, Kolkata, West Bengal - 700091',
  },
  {
    image: loc3,
    address: '789 Marine Drive, Churchgate, Mumbai, Maharashtra - 400020',
  },
  {
    image: loc4,
    address: '10 Anna Salai, Teynampet, Chennai, Tamil Nadu - 600018',
  },
  {
    image: loc5,
    address: '56 Rajpath Road, Connaught Place, New Delhi - 110001',
  },
];

const Locations = () => {
  return (
    <Container>
      <Title>Our Locations</Title>
      <Grid>
        {locations.map((loc, index) => (
          <Card key={index}>
            <Image src={loc.image} alt={`Location ${index + 1}`} />
            <Address>{loc.address}</Address>
          </Card>
        ))}
      </Grid>
    </Container>
  );
};

export default Locations;

// Styled Components
const Container = styled.div`
  padding: 40px 20px;
  background: #f9f9f9;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 30px;
  color: #333;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const Address = styled.p`
  padding: 15px 20px;
  font-size: 1rem;
  color: #444;
  line-height: 1.5;
  background-color: #fff;
`;
