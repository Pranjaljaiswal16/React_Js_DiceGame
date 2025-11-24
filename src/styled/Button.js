import styled from "styled-components";

export const Button = styled.button`
  padding: 10px 18px;
  background-color: #000000;
  border-radius: 5px;
  color: white;
  min-width: 220px;
  border: none;
  font-size: 16px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: 0.4s background ease-in;

  &:hover {
    background-color: white;
    color: #383838;
    border: 1px solid #383838;
    transition: 0.3s background ease-in;
  }
`;

export const OutlineBtn = styled(Button)`
  background-color: white;
  border: 1px solid black;
  color: black;
  &:hover {
    background-color: black;
    color: white;
    border: 1px solid transparent;
  }
`;
