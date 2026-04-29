import { content } from "@/app/data";
import { Box, Typography, Card, CardContent } from "@mui/material";

export const ImpactStories = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'primary.dark', color: 'white' }}>
      <Typography variant="h4" sx={{ mb: 5, fontWeight: 300 }}>
        Real Impact. <Box component="span" sx={{ fontWeight: 700 }}>Real Stories.</Box>
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {content.stories.map((story, index) => (
          <Card 
            key={index} 
            elevation={0}
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.1)', 
              color: 'white', 
              borderLeft: 6, 
              borderColor: 'secondary.main',
              borderRadius: '0 20px 20px 0',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.15)',
                transform: 'translateX(8px)'
              }
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                {story.title}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6 }}>
                {story.desc}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};