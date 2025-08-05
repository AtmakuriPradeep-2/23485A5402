import React from 'react';
import { Container, Typography } from '@mui/material';

const HomePage = () => {
  return (
    <Container>
      <Typography variant="h3" align="center" sx={{ mt: 4 }}>
        Welcome to URL Shortener!
      </Typography>
      <Typography variant="body1" align="center" sx={{ mt: 2 }}>
        Use the sidebar to shorten URLs or view statistics.
      </Typography>
    </Container>
  );
};

export default HomePage;
