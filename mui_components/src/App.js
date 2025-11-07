// src/App.js
import React, { useState } from "react";
import { Container } from "@mui/material";
import AppHeader from "./components/AppHeader";
import NameInput from "./components/NameInput";
import SubmitButton from "./components/SubmitButton";
import CardInfo from "./components/CardInfo";
import TextField from "./components/NewTextField";
import NewSlider from "./components/NewSlider";
import AvatarGroups from "./components/AvatarGroups";

function App() {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    alert(`Hello, ${name}`);
  };

  return (
    <div>
      <AppHeader />
      <AvatarGroups/>
      <Container style={{ marginTop: "2rem" }}>
        <NameInput
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <SubmitButton onClick={handleSubmit} />
      </Container>

      <br></br><hr></hr>
      <CardInfo/>
      <br></br> <br></br>
      <TextField/>
      <br/><br/>
      <NewSlider/>
      <br/><br/><br/>

      

     


    </div>
  );
}

export default App;
