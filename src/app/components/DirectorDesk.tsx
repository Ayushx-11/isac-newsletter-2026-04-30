import { content } from "@/app/data";
import { Box, Typography, Card, CardContent, Avatar, Divider, Stack } from "@mui/material";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export const DirectorDesk = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'background.default' }}>
      <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5, mb: 3, display: 'block', pl: 1 }}>
        FROM THE DESK OF THE DIRECTOR
      </Typography>
      
      <Card elevation={0} sx={{ bgcolor: 'white', overflow: 'visible', borderRadius: '24px', border: '1px solid rgba(0, 0, 0, 0.08)' }}>
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          {/* Decorative Quote Icon */}
          <Box sx={{ position: 'relative', mb: 2 }}>
             <FormatQuoteIcon sx={{ fontSize: 60, color: 'primary.light', opacity: 0.3, position: 'absolute', top: -30, left: -20 }} />
          </Box>

          <Typography variant="body1" sx={{ color: 'text.primary', mb: 3, fontSize: '1.15rem', lineHeight: 1.7 }}>
            <Box component="span" sx={{ fontSize: '3rem', float: 'left', lineHeight: 0.7, mr: 1, fontWeight: 700, color: 'primary.main' }}>I</Box>
            {content.director.text1}
          </Typography>
          
          <Box sx={{ borderLeft: 3, borderColor: 'primary.main', pl: 3, py: 2, my: 4, bgcolor: 'primary.light', bgOpacity: 0.1, borderRadius: '0 16px 16px 0' }}>
            <Typography variant="h6" component="p" sx={{ fontStyle: 'italic', color: 'primary.dark', fontWeight: 400, fontSize: '1.1rem' }}>
              "Millions of citizens are online, yet few know how to protect themselves."
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.7, fontSize: '1rem' }}>
            {content.director.text2}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.7, fontSize: '1rem' }}>
            {content.director.text3}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.7, fontSize: '1rem' }}>
            {content.director.text4}
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.main' }}>D</Avatar>
            <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Director Name
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {content.director.text5}
                </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};