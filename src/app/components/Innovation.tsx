import { content } from "@/app/data";
import { Box, Typography, Grid, Paper, Chip, Stack } from "@mui/material";
import { Lightbulb, Campaign, Security } from "@mui/icons-material";
import { googleBlue, googleYellow, googleGreen } from "@/app/theme";

export const Innovation = () => {
  return (
    <Box sx={{ px: 4, py: 6 }}>
      {/* Scroll Control Card - Dark Mode Tech Feel */}
      <Paper elevation={0} sx={{ mb: 3, overflow: 'hidden', bgcolor: '#202124', color: 'white', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
        <Box
          height="220"
          sx={{ 
            bgcolor: 'rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '12px'
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Image placeholder
          </Typography>
        </Box>
        
        <Box sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
             <Typography variant="caption" sx={{ bgcolor: googleBlue, px: 1.5, py: 0.5, borderRadius: '8px', fontWeight: 700 }}>
                NEW LAUNCH
             </Typography>
          </Box>
          
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            {content.innovation.scrollControl.title}
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400', mb: 3, fontWeight: 300 }}>
            {content.innovation.scrollControl.desc}
          </Typography>
          
          <Paper elevation={0} sx={{ p: 2.5, bgcolor: 'rgba(255,255,255,0.08)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Typography variant="caption" sx={{ color: googleBlue, fontWeight: 700, display: 'block', mb: 0.5 }}>
              SPECIAL ACKNOWLEDGMENT
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'white' }}>
              {content.innovation.scrollControl.ack}
            </Typography>
          </Paper>
        </Box>
      </Paper>

      {/* Certifications & Roundtable */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <Paper elevation={0} sx={{ p: 4, bgcolor: 'white', borderRadius: '24px', border: '1px solid rgba(0, 0, 0, 0.08)' }}>
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 3, display: 'flex', alignItems: 'center', fontWeight: 600 }}>
              <Lightbulb sx={{ color: googleBlue, mr: 1, fontSize: 28 }} />
              New Certifications
            </Typography>
            <Stack spacing={1.5} sx={{ mb: 3 }}>
              {content.innovation.certs.map((cert, i) => (
                <Chip key={i} label={cert} color="primary" size="small" />
              ))}
            </Stack>
            
            {/* Certificate Samples Placeholder */}
            <Box
              height="180"
              sx={{ 
                bgcolor: 'rgba(0, 0, 0, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '12px'
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Certificate samples placeholder
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Paper elevation={0} sx={{ p: 4, bgcolor: googleBlue, color: 'white', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Typography variant="overline" sx={{ opacity: 0.85, fontWeight: 600, letterSpacing: '0.1em' }}>
              October 2025
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, mt: 0.5, lineHeight: 1.2 }}>
              {content.roundtable.title}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3, lineHeight: 1.6 }}>
              {content.roundtable.desc}
            </Typography>
            
            {/* Roundtable Event Photos Placeholder */}
            <Box
              height="200"
              sx={{ 
                bgcolor: 'rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                mb: 3
              }}
            >
              <Typography variant="body2" sx={{ color: 'white', opacity: 0.9 }}>
                Roundtable event photos placeholder
              </Typography>
            </Box>
            
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.15)', p: 2.5, borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)' }}>
              <Typography variant="caption" sx={{ display: 'block', opacity: 0.85, fontWeight: 600, letterSpacing: '0.05em', mb: 0.5 }}>
                HONORARY MENTION
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.5 }}>
                {content.roundtable.ack}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};