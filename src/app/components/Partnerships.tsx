import { content } from "@/app/data";
import { Box, Typography, Paper, Divider } from "@mui/material";

export const Partnerships = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'background.default' }}>
      <Typography variant="overline" sx={{ display: 'block', textAlign: 'center', color: 'text.secondary', fontWeight: 700, mb: 5, letterSpacing: 2 }}>
        OUR PARTNERS
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {content.partnerships.map((partner, index) => (
          <Paper 
            key={index} 
            elevation={0} 
            sx={{ 
              p: 5, 
              textAlign: 'center', 
              borderRadius: '24px',
              border: '1px solid',
              borderColor: 'rgba(0, 0, 0, 0.08)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                borderColor: 'primary.main',
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)'
              }
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
              {partner.name}
            </Typography>
            <Divider sx={{ width: 40, mx: 'auto', mb: 2.5, borderColor: 'primary.main', borderWidth: 2 }} />
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              {partner.desc}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};