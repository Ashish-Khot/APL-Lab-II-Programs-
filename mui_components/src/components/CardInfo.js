import React from "react";
import { Card, CardContent, CardActions, Typography, Button } from "@mui/material";

const CardInfo = () => {
  return (
    <Card sx={{ maxWidth: 400, margin: "5rem " }}>
      <CardContent>
        <Typography variant="h5">Welcome to MUI</Typography>
        <Typography variant="body2" color="text.secondary">
          This is a simple card component 
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="yello">Learn More</Button>
      </CardActions>
    </Card>
  );
};

export default CardInfo;
