
import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

const AppHeader = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h3">My MUI App</Typography>
      </Toolbar>
    </AppBar>
  );
};

export default AppHeader;
