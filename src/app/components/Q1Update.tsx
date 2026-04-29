import { content } from "@/app/data";
import { Box, Typography, Grid, Paper, Stack } from "@mui/material";
import { googleBlue, googleRed, googleGreen } from "@/app/theme";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

export const Q1Update = () => {
  const c = content.q1Update;
  const monthColors = [googleRed, googleGreen];

  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'white' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <TrendingUpIcon sx={{ color: googleGreen, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 4 }}>
        {c.title}
      </Typography>

      <Paper elevation={0} sx={{ p: 4, bgcolor: googleBlue, color: 'white', borderRadius: '24px', mb: 3, textAlign: 'center' }}>
        <Typography variant="overline" sx={{ opacity: 0.85, letterSpacing: 2, fontWeight: 700 }}>
          JAN — MAR 2026 TOTAL
        </Typography>
        <Typography variant="h1" sx={{ fontSize: '4.5rem', fontWeight: 700, lineHeight: 1, my: 1 }}>
          {c.total}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9 }}>
          CCIOs Trained
        </Typography>
      </Paper>

      <Grid container spacing={2}>
        {c.months.map((m, i) => {
          const color = monthColors[i % monthColors.length];
          return (
            <Grid size={{ xs: 12 }} key={i}>
              <Paper elevation={0} sx={{ p: 2.5, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.08)', bgcolor: 'white', display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <Box sx={{ minWidth: 56, height: 56, borderRadius: '14px', bgcolor: `${color}1A`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, color }}>
                    {m.count}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {['January','February','March'].includes(m.month) ? `${m.month} 2026` : m.month}
                  </Typography>
                  {m.footnote && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.25 }}>
                      {m.footnote}
                    </Typography>
                  )}
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, p: { xs: 2.5, sm: 3 }, bgcolor: '#FFF8E1', borderRadius: '14px', border: '1px solid #FFE082' }}>
        <Box component="ul" sx={{ m: 0, pl: 3, color: '#5F4100', listStyleType: 'disc', '& li::marker': { color: '#F57F17', fontSize: '1.1em' } }}>
          {c.restructureNote.map((point, i) => (
            <Typography
              key={i}
              component="li"
              variant="body2"
              sx={{
                display: 'list-item',
                lineHeight: 1.65,
                fontWeight: 500,
                fontSize: '0.95rem',
                pl: 0.5,
                mb: 1.25,
                '&:last-child': { mb: 0 },
              }}
            >
              {point}
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
