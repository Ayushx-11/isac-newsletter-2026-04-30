import { ThemeProvider, CssBaseline, Box, Paper } from "@mui/material";
import { theme } from "./theme";
import { Header } from "./components/Header";
import { Q1Update } from "./components/Q1Update";
import { NCSSPCohort } from "./components/NCSSPCohort";
import { CCIOProgram } from "./components/CCIOProgram";
import { NewMOUs } from "./components/NewMOUs";
import { ImpactAdvocacyMeetUp } from "./components/ImpactAdvocacyMeetUp";
import { CFR } from "./components/CFR";
import { Footer } from "./components/Footer";

export default function App(props: any) {
  // Filter out Figma-specific data attributes
  const { ...rest } = props;
  const cleanProps = Object.keys(rest).reduce((acc: any, key) => {
    if (!key.startsWith('data-fg-')) {
      acc[key] = rest[key];
    }
    return acc;
  }, {});

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        {...cleanProps}
        sx={{ 
          minHeight: '100vh', 
          bgcolor: '#e0e0e0', // Keep a background for the "email client" feel outside
          py: 4, 
          display: 'flex', 
          justifyContent: 'center' 
        }}
      >
        <Paper 
          elevation={4}
          sx={{ 
            width: '100%', 
            maxWidth: 600, 
            bgcolor: 'background.default',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <Header />
          <Q1Update />
          <NCSSPCohort />
          <CCIOProgram />
          <NewMOUs />
          <ImpactAdvocacyMeetUp />
          <CFR />
          <Footer />
        </Paper>
      </Box>
    </ThemeProvider>
  );
}