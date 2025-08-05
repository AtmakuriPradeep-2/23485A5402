import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Grid
} from '@mui/material';

const URLShortenerPage = () => {
  const [urlInputs, setUrlInputs] = useState([
    { longUrl: '', shortcode: '', validity: '' }
  ]);

  // Add a new empty input set (max 5)
  const handleAddInput = () => {
    if (urlInputs.length < 5) {
      setUrlInputs([
        ...urlInputs,
        { longUrl: '', shortcode: '', validity: '' }
      ]);
    }
  };

  // Update a specific field
  const handleChange = (index, field, value) => {
    const updatedInputs = [...urlInputs];
    updatedInputs[index][field] = value;
    setUrlInputs(updatedInputs);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          URL Shortener
        </Typography>

        {urlInputs.map((input, index) => (
          <Box key={index} sx={{ mt: 3, p: 2, border: '1px solid #ccc', borderRadius: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Long URL"
                  value={input.longUrl}
                  onChange={(e) => handleChange(index, 'longUrl', e.target.value)}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Custom Shortcode (optional)"
                  value={input.shortcode}
                  onChange={(e) => handleChange(index, 'shortcode', e.target.value)}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Validity (in minutes)"
                  type="number"
                  value={input.validity}
                  onChange={(e) => handleChange(index, 'validity', e.target.value)}
                />
              </Grid>
            </Grid>
          </Box>
        ))}

        <Box sx={{ mt: 3 }}>
          <Button
            variant="outlined"
            onClick={handleAddInput}
            disabled={urlInputs.length >= 5}
          >
            + Add Another URL
          </Button>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Button variant="contained" color="primary">
            Shorten All URLs
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default URLShortenerPage;
