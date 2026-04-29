import { content } from "@/app/data";
import { Box, Typography, Card, CardContent, CardMedia, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export const Clinics = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'background.default' }}>
      <Card elevation={0} sx={{ overflow: 'visible', borderRadius: '24px', border: '1px solid rgba(0, 0, 0, 0.08)' }}>
        <CardMedia
          component="img"
          height="250"
          image="https://images.unsplash.com/photo-1719903466697-ee9437c8572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGluaWMlMjBpbnRlcmlvciUyMGNvdW5zZWxpbmd8ZW58MXx8fHwxNzY5NDY2MjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Cyber Wellness Clinic"
          sx={{ borderRadius: '24px 24px 0 0' }}
        />
        <CardContent sx={{ p: 5 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
              {content.clinics.title}
            </Typography>
            <Typography variant="subtitle2" sx={{ letterSpacing: 1, textTransform: 'uppercase', color: 'text.secondary' }}>
              {content.clinics.subtitle}
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ mb: 3, fontWeight: 500, color: 'text.primary' }}>
            Locations: {content.clinics.locations}
          </Typography>

          <List disablePadding sx={{ mb: 4 }}>
            {content.clinics.features.map((feature, i) => (
              <ListItem key={i} disablePadding sx={{ mb: 1.5 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText primary={feature} />
              </ListItem>
            ))}
          </List>

          <Box sx={{ borderLeft: 4, borderColor: 'warning.main', pl: 3, py: 2, bgcolor: 'warning.light', bgOpacity: 0.1, borderRadius: '0 16px 16px 0' }}>
            <Typography variant="body1" sx={{ fontStyle: 'italic', color: 'text.primary' }}>
              {content.clinics.quote}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};