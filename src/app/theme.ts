import { createTheme } from '@mui/material/styles';

// Google Brand Colors
export const googleBlue = '#4285F4';
export const googleRed = '#EA4335';
export const googleYellow = '#FBBC05';
export const googleGreen = '#34A853';

export const theme = createTheme({
  palette: {
    primary: {
      main: googleBlue,
      light: '#D2E3FC', // Google Blue 100
      dark: '#174EA6', // Google Blue 700
    },
    secondary: {
      main: googleRed,
      light: '#FAD2CF', // Google Red 100
      dark: '#A50E0E', // Google Red 700
    },
    error: {
      main: googleRed,
    },
    warning: {
      main: googleYellow,
    },
    success: {
      main: googleGreen,
    },
    background: {
      default: '#F0F2F5', // Slightly darker than white for contrast
      paper: '#FFFFFF',
    },
    text: {
      primary: '#202124',
      secondary: '#5F6368',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 400, fontSize: '2.5rem' },
    h2: { fontWeight: 400, fontSize: '2rem' },
    h3: { fontWeight: 400, fontSize: '1.75rem' },
    h4: { fontWeight: 400, fontSize: '1.5rem' },
    h5: { fontWeight: 500, fontSize: '1.25rem' },
    h6: { fontWeight: 500, fontSize: '1rem', letterSpacing: 0.15 },
    body1: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: 0.15 },
    body2: { fontSize: '0.875rem', lineHeight: 1.43, letterSpacing: 0.17 },
    button: { textTransform: 'none', fontWeight: 500 },
  },
  shape: {
    borderRadius: 16, // More modern, Material 3 feel
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Pill shape
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 1px 2px rgba(60,64,67,0.3), 0px 1px 3px 1px rgba(60,64,67,0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 1px 2px 0px rgba(60,64,67,0.3), 0px 1px 3px 1px rgba(60,64,67,0.15)',
          transition: 'box-shadow 0.3s ease-in-out',
          '&:hover': {
            boxShadow: '0px 4px 8px 3px rgba(60,64,67,0.15), 0px 1px 3px rgba(60,64,67,0.3)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
  },
});
