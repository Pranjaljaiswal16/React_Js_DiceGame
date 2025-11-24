import StartGame from "./components/StartGame";
import "./App.css";
import { useState } from "react";
import Gameplay from "./components/Gameplay";

const App = () => {
  const [isGameStarted, setisGameStarted] = useState(false);

  const toggleGamePlay = () => {
    setisGameStarted((prev) => !prev);
  };

  return (
    <>
      <div>
        {isGameStarted ? <Gameplay /> : <StartGame toggle={toggleGamePlay} />}
      </div>
    </>
  );
};

export default App;
