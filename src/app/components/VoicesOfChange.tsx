import { content } from "@/app/data";
import { Box, Typography, Grid, Card, CardMedia, CardContent, Chip, Stack } from "@mui/material";
import { googleBlue } from "@/app/theme";
import { useState } from "react";

export const VoicesOfChange = () => {
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'background.default' }}>
      {/* Section Header */}
      <Stack 
        direction="row" 
        alignItems="center" 
        justifyContent="space-between" 
        sx={{ mb: 6 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 300, mb: 0.5 }}>
            Voices of <Box component="span" sx={{ fontWeight: 700 }}>Change</Box>
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Meet the experts driving digital safety
          </Typography>
        </Box>
        <Chip 
          label="Experts" 
          color="primary" 
          size="small" 
          sx={{ 
            borderRadius: '12px',
            fontWeight: 600,
            px: 1.5
          }} 
        />
      </Stack>

      {/* Speaker Grid - 3 Column Layout */}
      <Grid container spacing={3}>
        {content.speakers.map((speaker, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <SpeakerCard speaker={speaker} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const SpeakerCard = ({ speaker }: { speaker: { name: string; role: string; image: string } }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Card 
      elevation={0}
      sx={{ 
        height: '340px',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'white',
        borderRadius: '24px',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        overflow: 'hidden',
        '&:hover': { 
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
          borderColor: googleBlue,
        }
      }}
    >
      {/* Rectangular Image with Consistent Aspect Ratio */}
      {imageError ? (
        <Box
          sx={{
            aspectRatio: '4/5',
            width: '100%',
            bgcolor: 'rgba(66, 133, 244, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="body2" sx={{ color: googleBlue, fontWeight: 600 }}>
            {speaker.name.split(' ').map(n => n[0]).join('')}
          </Typography>
        </Box>
      ) : (
        <CardMedia
          component="img"
          image={speaker.image}
          alt={speaker.name}
          onError={() => setImageError(true)}
          sx={{ 
            aspectRatio: '4/5',
            width: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {/* Card Content */}
      <CardContent 
        sx={{ 
          p: 3,
          pb: 3.5,
          pt: 2.5,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'center',
          bgcolor: 'white'
        }}
      >
        <Typography 
          variant="subtitle1" 
          sx={{ 
            fontWeight: 700, 
            lineHeight: 1.4, 
            mb: 0.75,
            color: '#202124',
            fontSize: '0.9rem',
            textWrap: 'balance',
          }}
        >
          {speaker.name}
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ 
            color: googleBlue, 
            fontWeight: 600, 
            lineHeight: 1.5,
            fontSize: '0.775rem',
            letterSpacing: '0.01em'
          }}
        >
          {speaker.role}
        </Typography>
      </CardContent>
    </Card>
  );
};