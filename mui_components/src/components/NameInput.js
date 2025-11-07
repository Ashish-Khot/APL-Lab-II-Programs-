// src/components/NameInput.js
import React from "react";
import { TextField } from "@mui/material";

const NameInput = ({ value, onChange }) => {
  return (
    <>

     <TextField
      label="Enter your name"
      variant="outlined"
      fullWidth
      value={value}
      onChange={onChange}
      style={{ marginBottom: "1rem" }}
    />
    {/* <TextField
     label="Enter your email"
     varient="outlined"
     fullWidth
     value={value}
     onChange={onChange}
     style={{marginBottom: "1rem"}}
    /> */}


   
    
    </>
   
    
  );
};

export default NameInput;
