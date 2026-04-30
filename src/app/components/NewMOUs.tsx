import { content } from "@/app/data";
import { Box, Typography, Paper, Stack } from "@mui/material";
import { googleBlue, googleGreen } from "@/app/theme";
import HandshakeIcon from '@mui/icons-material/Handshake';
import EventIcon from '@mui/icons-material/Event';

export const NewMOUs = () => {
  const c = content.mous;

  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'white' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <HandshakeIcon sx={{ color: googleGreen, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2, textTransform: 'none' }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 4 }}>
        Strategic <Box component="span" sx={{ fontWeight: 700, color: googleGreen }}>Partnerships</Box>
      </Typography>

      <Stack spacing={2}>
        {c.items.map((m, i) => (
          <Paper key={i} elevation={0} sx={{ p: 3, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.08)', bgcolor: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <Box sx={{ width: 56, height: 56, bgcolor: 'white', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
              {m.logo ? (
                <Box
                  component="img"
                  src={m.logo}
                  alt={`${m.name} logo`}
                  sx={{ maxWidth: '80%', maxHeight: '80%', objectFit: 'contain' }}
                />
              ) : (
                <Typography variant="caption" sx={{ color: '#9AA0A6', fontSize: '0.55rem', textAlign: 'center' }}>
                  Logo<br />placeholder
                </Typography>
              )}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1" sx={{ fontWeight: 700, lineHeight: 1.35, mb: 0.5 }}>
                {m.name}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <EventIcon sx={{ fontSize: 14, color: googleBlue }} />
                <Typography variant="caption" sx={{ color: googleBlue, fontWeight: 600 }}>
                  Signed {m.date}
                </Typography>
              </Stack>
            </Box>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
};
