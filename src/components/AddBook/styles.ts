import styled from "styled-components";

export const FormContainer = styled.div`
  background: linear-gradient(45deg, #d3a8ff, #b58cff, #7a6cff);
  background-size: cover; 
  min-height: 100vh; 
  width: 100%; 
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center; 
  justify-content: center; 
  box-sizing: border-box; 
  z-index: 0;

  h2 {
    color: #333;
    text-align: center;
    margin-bottom: 1rem;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 500px; 
    width: 100%;
  }
`;


export const Info = styled.div`
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  font-weight: 500;
  color: #333;
`;

export const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    border-color: #646cff;
    outline: none;
  }
`;

export const TextArea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  resize: vertical;

  &:focus {
    border-color: #646cff;
    outline: none;
  }
`;

export const SubmitButton = styled.button`
  padding: 0.7rem;
  font-size: 1rem;
  font-weight: 600;
  background-color: #646cff;
  border: none;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #535bf2;
  }
`;
