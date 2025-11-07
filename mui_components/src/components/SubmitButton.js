// src/components/SubmitButton.js
import React from "react";
import { Button } from "@mui/material";

const SubmitButton = ({ onClick }) => {
  return (
    <Button
      variant="contained"
      color="primary"
      onClick={onClick}
    >
      Submit
    </Button>
  );
};

export default SubmitButton;
