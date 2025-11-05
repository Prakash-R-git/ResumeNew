import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

function Footer() {
  return (
    <Box 
      sx={{
        backgroundColor: 'purple',
        color: 'white',
        textAlign: 'center',
        py: 2,
        mt: 5
      }}
    >
      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
        Resume-Builder
      </Typography>
      <Typography variant="body2">
        © {new Date().getFullYear()} All rights reserved.
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Built with ❤️ by{' '}
        <Link 
          href="https://github.com/" 
          target="_blank" 
          rel="noopener" 
          underline="hover" 
          sx={{ color: 'white', fontWeight: 'bold' }}
        >
          YourName
        </Link>
      </Typography>
    </Box>
  )
}

export default Footer
