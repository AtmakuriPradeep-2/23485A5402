import React from 'react';
import { Container, Typography, Box } from '@mui/material';

function StatsPage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          URL Stats
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This page will show stats for all your shortened URLs.
        </Typography>
      </Box>
    </Container>
  );
}

export default StatsPage;
