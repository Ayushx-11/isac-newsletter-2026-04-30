import { content } from "@/app/data";
import { Box, Typography, Paper, Stack, Chip } from "@mui/material";
import { Security, CheckCircle } from "@mui/icons-material";
import { googleGreen, googleBlue } from "@/app/theme";

export const Advisory = () => {
  return (
    <Box sx={{ px: 4, py: 6, bgcolor: '#F8F9FA' }}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: 4, 
          bgcolor: 'white', 
          borderRadius: '24px', 
          border: '1px solid rgba(0, 0, 0, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Decorative Circle */}
        <Box 
          sx={{ 
            position: 'absolute', 
            top: -40, 
            right: -40, 
            width: 120, 
            height: 120, 
            borderRadius: '50%', 
            bgcolor: 'rgba(52, 168, 83, 0.08)' 
          }} 
        />
        
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <Box 
            sx={{ 
              width: 48, 
              height: 48, 
              borderRadius: '50%', 
              bgcolor: 'rgba(52, 168, 83, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Security sx={{ fontSize: 28, color: googleGreen }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {content.advisory.title}
            </Typography>
            <Chip 
              label="2M+ Reach" 
              size="small" 
              sx={{ 
                bgcolor: googleGreen, 
                color: 'white', 
                fontWeight: 600,
                mt: 0.5
              }} 
            />
          </Box>
        </Stack>

        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.6 }}>
          {content.advisory.desc}
        </Typography>

        <Stack spacing={2}>
          {content.advisory.items.map((item, index) => (
            <Stack 
              key={index} 
              direction="row" 
              alignItems="center" 
              spacing={1.5}
              sx={{ 
                p: 2, 
                bgcolor: '#F8F9FA', 
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.06)'
              }}
            >
              <CheckCircle sx={{ color: googleGreen, fontSize: 20 }} />
              <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>

        {/* Advisory Poster Placeholder */}
        <Box
          sx={{ 
            mt: 3,
            height: 220,
            bgcolor: 'rgba(0, 0, 0, 0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '16px',
            border: '2px dashed rgba(0, 0, 0, 0.1)'
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Advisory poster/infographic placeholder
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
