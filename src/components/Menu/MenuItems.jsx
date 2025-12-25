import React from "react";
import styled from "styled-components";
import dish1 from "./../../assets/Zomato.jpeg";

const regularItems = [
  {
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables.",
    price: 120,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables.",
    price: 120,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables.",
    price: 120,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables.",
    price: 120,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Veg Biryani",
    description: "Aromatic rice with mixed vegetables.",
    price: 120,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  {
    name: "Paneer Butter",
    description: "Paneer cubes in creamy tomato gravy.",
    price: 180,
    image: dish1,
  },
  // Add more items...
];

const specialItems = [
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  {
    name: "Chicken Biryani",
    description: "Spicy rice with succulent chicken pieces.",
    price: 220,
    image: dish1,
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich butter gravy.",
    price: 250,
    image: dish1,
  },
  // Add more items...
];

const MenuItems = () => {
  return (
    <Container>
      <Section>
        <Heading>Regular Items</Heading>
        <ItemList>
          {regularItems.map((item, index) => (
            <ItemCard key={index}>
              <Image src={item.image} alt={item.name} />
              <Details>
                <Title>{item.name}</Title>
                <Description>{item.description}</Description>
                <Price>₹ {item.price}</Price>
                <Actions>
                  <Button>Zomato</Button>
                  <Button>Swiggy</Button>
                </Actions>
              </Details>
            </ItemCard>
          ))}
        </ItemList>
      </Section>
      <Section>
        <Heading>Special Items</Heading>
        <ItemList>
          {specialItems.map((item, index) => (
            <ItemCard key={index}>
              <Image src={item.image} alt={item.name} />
              <Details>
                <Title>{item.name}</Title>
                <Description>{item.description}</Description>
                <Price>₹ {item.price}</Price>
                <Actions>
                  <Button>Zomato</Button>
                  <Button>Swiggy</Button>
                </Actions>
              </Details>
            </ItemCard>
          ))}
        </ItemList>
      </Section>
    </Container>
  );
};

export default MenuItems;

const Container = styled.div`
  padding: 20px;
  background-color: #f4f4f4;
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const Heading = styled.h2`
  text-align: center;
  color: #00bfff;
  font-size: 2.8rem;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px #0000ff;
`;

const ItemList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
`;

const ItemCard = styled.div`
  width: 220px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-10px);
  }

  @media (max-width: 1024px) {
    width: 45%;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
`;

const Details = styled.div`
  padding: 15px;
`;

const Title = styled.h3`
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 0.9rem;
  color: #777;
  margin-bottom: 10px;
`;

const Price = styled.p`
  font-size: 1rem;
  color: #000;
  margin-bottom: 10px;
`;

const Actions = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Button = styled.button`
  background-color: #ff5722;
  color: #fff;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #e64a19;
  }
`;

// @media (max-width: 768px) {
//   const ItemCard = styled.div`
//     width: 45%;
//   `;
// }

// @media (max-width: 480px) {
//   const ItemCard = styled.div`
//     width: 100%;
//   `;
// }
