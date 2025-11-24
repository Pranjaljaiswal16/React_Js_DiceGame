import styled from "styled-components";
import HomeDice from "../assets/Home_Dice.png";
import { Button } from "../styled/Button";

const StartGame = (props) => {
  // const toggle = props.toggle;
  const { toggle } = props;
  return (
    <>
      <Container>
        <div>
          <img src={HomeDice} alt="Dice Home" />
        </div>

        <div className="content">
          <h1>Dice Game</h1>
          <Button onClick={toggle}>Play Now</Button>
        </div>
      </Container>
    </>
  );
};

export default StartGame;

const Container = styled.div`
  max-width: 1180px;
  margin: 0px auto;
  display: flex;
  align-items: center;
  height: 100vh;

  .content {
    h1 {
      font-size: 96px;
      font-weight: 800;
      white-space: nowrap;
    }
  }
`;
