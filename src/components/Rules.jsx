import styled from "styled-components";

const Rules = () => {
  return (
    <>
      <RulesContainer>
        <h2>How to play dice game</h2>
        <div className="text">
          <ul>
            <li>Select any number</li>
            <li>Click on dice image</li>
            <li>
              after click on dice if selected number is equal to dice number you
              will get same point as dice{" "}
            </li>
            <li>if you get wrong guess then 2 point will be dedcuted </li>
          </ul>
        </div>
      </RulesContainer>
    </>
  );
};

export default Rules;

const RulesContainer = styled.div`
  background-color: #fbf1f1;
  max-width: 800px;
  margin: 40px auto;
  padding: 30px;
  border-radius: 7px;
  .h2 {
    font-size: 24px;
    font-weight: bold;
  
  }
  .text {
    margin-top: 24px;
  }
`;
