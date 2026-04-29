import { content } from "@/app/data";
import { Box, Typography, Grid, Card, Avatar } from "@mui/material";
import { googleBlue, googleRed, googleGreen } from "@/app/theme";
import SchoolIcon from '@mui/icons-material/School';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PublicIcon from '@mui/icons-material/Public';

export const ImpactStats = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'white' }}>
      <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
            DATA ANALYTICS
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 400, mt: 1 }}>
            2025 <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>By The Numbers</Box>
          </Typography>
      </Box>

      <Grid container spacing={3}>
        {content.stats.items.map((item, index) => {
          const colors = [googleBlue, googleRed, googleGreen];
          const color = colors[index % colors.length];
          const icons = [SchoolIcon, FavoriteIcon, PublicIcon];
          const Icon = icons[index % icons.length];

          return (
            <Grid size={{ xs: 12 }} key={index}>
              <Card elevation={0} sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  p: 3,
                  borderRadius: '24px',
                  border: '1px solid',
                  borderColor: 'rgba(0, 0, 0, 0.08)',
                  boxShadow: 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                      borderColor: color,
                      bgcolor: `${color}0A`,
                      transform: 'translateY(-2px)'
                  }
              }}>
                <Avatar sx={{ bgcolor: `${color}20`, color: color, width: 56, height: 56, mr: 3 }}>
                    <Icon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ color: 'text.primary', fontWeight: 700, lineHeight: 1 }}>
                    {item.number}
                  </Typography>
                  <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', lineHeight: 1.5 }}>
                    {item.label}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 6, p: 4, bgcolor: 'warning.light', borderRadius: '24px', color: 'warning.contrastText', position: 'relative', overflow: 'hidden', border: '1px solid rgba(0, 0, 0, 0.08)' }}>
        <Box sx={{ position: 'absolute', top: -10, right: -10, width: 60, height: 60, bgcolor: 'warning.main', borderRadius: '50%', opacity: 0.2 }} />
        <Typography variant="h6" sx={{ fontWeight: 500, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          "{content.stats.highlight}"
        </Typography>
      </Box>
    </Box>
  );
};