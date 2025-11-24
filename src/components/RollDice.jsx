import styled from "styled-components";
import DiceOne from "../assets/dice_1.png";
import { useState } from "react";

const RollDice = ({ rollDice, currentDice }) => {
  return (
    <>
      <DiseContainer>
        <div className="dice" onClick={rollDice}>
          <img src={`src/assets/dice_${currentDice}.png`} alt="dice 1" />
        </div>
        <p>Click on Dice to roll</p>
      </DiseContainer>
    </>
  );
};

export default RollDice;

const DiseContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 48px;
  .dice {
    cursor: pointer;
  }

  p {
    font-size: 24px;
  }
`;
