import { content } from "@/app/data";
import { Box, Typography, Chip, Stack, Divider } from "@mui/material";
import StarIcon from '@mui/icons-material/Star';

export const StarOfficers = () => {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', px: 4, py: 8 }}>
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 2 }}>
          Star Intervention Officers
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          Going beyond the call of duty. Unwavering commitment. Real impact.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {content.ccios.map((name, index) => (
          <Chip 
            key={index}
            icon={<StarIcon sx={{ fontSize: 16, color: 'primary.main' }} />}
            label={name}
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main', 
              fontWeight: 600,
              '& .MuiChip-icon': { color: 'primary.main' }
            }} 
          />
        ))}
      </Box>

      <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.3)' }} />
      
      <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', opacity: 0.7, letterSpacing: 2 }}>
        HONOR ROLL 2025
      </Typography>
    </Box>
  );
};
