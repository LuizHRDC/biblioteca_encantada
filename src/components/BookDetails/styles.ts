import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; 
  padding: 2rem;
  background: linear-gradient(45deg, #d3a8ff, #b58cff, #7a6cff); 
  background-size: 400% 400%;
  animation: gradientBackground 10s ease infinite;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  z-index: 0;

  @keyframes gradientBackground {
    0% {
      background-position: 100% 50%;
    }
    50% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 100% 50%;
    }
  }
`;

export const Title = styled.h1`
  font-family: 'Cinzel', serif;
  margin-bottom: 1rem;
  font-size: 2.5rem;
  color: #fff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.7), 0 0 20px rgba(255, 255, 255, 0.7);
`;

export const InfoContainer = styled.div`
  background: rgba(255, 255, 255, 0.7);
  border-radius: 8px; 
  padding: 1.5rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
  margin-bottom: 2rem;
  width: 100%; 
  max-width: 800px; 
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Info = styled.div`
  margin: 10px 0;
  color: #333; 
`;

export const InfoLabel = styled.span`
  font-weight: bold;
  color: #333;
`;

export const InfoValue = styled.span`
  color: #666;
`;

export const Description = styled.p`
  margin-top: 20px;
  color: #333;
  line-height: 1.6;
  font-size: 1rem;
  text-align: left; 
`;


export const Button = styled.button`
  margin-top: 1rem; 
  padding: 0.7rem 1.5rem; 
  background-color: #646cff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
  font-size: 1rem;
  
  &:hover {
    background-color: #535bf2;
  }
`;
