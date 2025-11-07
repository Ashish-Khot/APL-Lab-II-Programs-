
import React from "react";
import Slider from "@mui/material/Slider";

function NewSlider(){
    return (
        <>

        <Slider
        size="small"
        defaultValue={70}
        aria-label="Small"
        valueLabelDisplay="auto"
      />

      <Slider
        
        defaultValue={50}
        aria-label="Default"
        valueLabelDisplay="auto"
      />
        
        </>
    );
}

export default NewSlider;