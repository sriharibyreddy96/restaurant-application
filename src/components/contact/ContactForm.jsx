import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    suggestion: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your suggestion!');
    setForm({ name: '', email: '', suggestion: '' });
  };

  return (
    <Wrapper>
      <AnimatedBorder>
        <Form onSubmit={handleSubmit}>
          <Title>Contact Us</Title>
          <Input
            type="text"
            name="name"
            value={form.name}
            placeholder="Your Name"
            onChange={handleChange}
            required
          />
          <Input
            type="email"
            name="email"
            value={form.email}
            placeholder="Your Email"
            onChange={handleChange}
            required
          />
          <Textarea
            name="suggestion"
            rows="5"
            value={form.suggestion}
            placeholder="Your Suggestion"
            onChange={handleChange}
            required
          />
          <Button type="submit">Submit</Button>
        </Form>
      </AnimatedBorder>
    </Wrapper>
  );
};

export default ContactForm;

// const rotate = keyframes`
//   0% {
//     border-image-source: linear-gradient(45deg, #ff6b6b, #ffa726);
//   }
//   100% {
//     border-image-source: linear-gradient(405deg, #ff6b6b, #ffa726);
//   }
// `;

const Wrapper = styled.div`
  padding: 100px 40px 20px 40px;
  background-color: #f4f4f4;
  display: flex;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
`;


const rotate = keyframes`
  0% {
    border-image-source: linear-gradient(45deg, #0000ff, #00bfff);
  }
  100% {
    border-image-source: linear-gradient(405deg, #0000ff, #00bfff);
  }
`;

const AnimatedBorder = styled.div`
  padding: 2px;
  border-radius: 12px;
  border: 4px solid transparent;
  border-image-slice: 1;
  animation: ${rotate} 6s linear infinite;
  background: linear-gradient(#fff, #fff) padding-box,
              linear-gradient(45deg, #0000ff, #00bfff) border-box;
  width: 100%;
  max-width: 540px;
  box-sizing: border-box;
`;


const Form = styled.form`
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;

  @media (max-width: 480px) {
    padding: 30px;
  }
`;


const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: border-color 0.3s;

  &:focus {
    border-color: #ff6b6b;
    outline: none;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
  resize: none;
  transition: border-color 0.3s;
  margin-bottom: 20px;

  &:focus {
    border-color: #ffa726;
    outline: none;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #00bfff;
  border: none;
  color: #fff;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0000ff;
  }
`;
