import styled from "styled-components";
import Numberselector from "./Numberselector";
import TotalScore from "./TotalScore";
import RollDice from "./RollDice";
import { useState } from "react";
import { Button, OutlineBtn } from "../styled/Button";
import Rules from "./Rules";

const Gameplay = () => {
  const [Score, setScore] = useState(0);
  const [selectedNumber, setselectedNumber] = useState();
  const [currentDice, setcurrentDice] = useState(2);
  const [Error, setError] = useState("");
  const [ShowRules, setShowRules] = useState(false);

  const genrateNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }

    const randomNumber = genrateNumber(1, 7);
    setcurrentDice(randomNumber);

    if (selectedNumber == randomNumber) {
      setScore(randomNumber + 1);
    } else {
      setScore(randomNumber - 1);
    }

    setselectedNumber("");
  };

  const resetScore = () => {
    setScore(0);
  };

  return (
    <>
      <MainContainer>
        <div className="top-section">
          <TotalScore Score={Score} />
          <Numberselector
            Error={Error}
            setError={setError}
            selectedNumber={selectedNumber}
            setselectedNumber={setselectedNumber}
          />
        </div>

        <RollDice currentDice={currentDice} rollDice={rollDice} />

        <div className="btns">
          <OutlineBtn onClick={resetScore}>Reset</OutlineBtn>
          <Button onClick={() => setShowRules(!ShowRules)}>Show Rules</Button>
        </div>

        {ShowRules ? <Rules /> : ""}
      </MainContainer>
    </>
  );
};

export default Gameplay;

const MainContainer = styled.div`
  padding-top: 40px;
  .top-section {
    display: flex;
    justify-content: space-between;
    align-items: end;
  }
  .btns {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    max-width: 220px;
    gap: 18px;
    margin: 0px auto;
    margin-top: 40px;
  }
`;
