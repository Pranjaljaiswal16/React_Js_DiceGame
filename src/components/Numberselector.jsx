import { useState } from "react";
import styled from "styled-components";

const Numberselector = (props) => {
  const { selectedNumber, setselectedNumber, Error, setError } = props;

  const array = [1, 2, 3, 4, 5, 6];

  const numberSelectorHandler = (value) => {
    setselectedNumber(value);
  
    setError("");
  };

  const number = array.map((value, i) => {
    return (
      <div>
        <div key={i}>
          {
            <Box
              isSelcted={value == selectedNumber}
              onClick={() => numberSelectorHandler(value)}
            >
              {value}
            </Box>
          }
        </div>
      </div>
    );
  });

  return (
    <>
      <NumberContainerSelector>
        <small>{Error}</small>
        <div className="flex">{number}</div>

        <p>Selected Number</p>
      </NumberContainerSelector>
    </>
  );
};

export default Numberselector;

const Box = styled.div`
  width: 72px;
  height: 72px;
  border: 1px solid #000000;
  display: flex;
  justify-content: center;

  align-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.isSelcted ? "black" : "white")};
  color: ${(props) => (props.isSelcted ? "white" : "black")};
`;

const NumberContainerSelector = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
  .flex {
    display: flex;
    gap: 24px;
  }
  p {
    font-size: 24px;
    font-weight: 700;
  }
  small {
    color: red;
    font-size: 18px;
    font-weight: 700;
    padding-right: 24px;
  }
`;
