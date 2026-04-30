import { content } from "@/app/data";
import { Box, Typography, Grid, Paper, Stack, Chip, Divider, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { googleBlue, googleRed, googleYellow, googleGreen } from "@/app/theme";
import SchoolIcon from '@mui/icons-material/School';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const onsiteColors = [googleBlue, googleRed, googleGreen];

export const NCSSPCohort = () => {
  const c = content.ncssp;
  return (
    <Box sx={{ px: 4, py: 8, bgcolor: '#F8F9FA' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <SchoolIcon sx={{ color: googleBlue, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 0.5 }}>
        <Box component="span" sx={{ fontWeight: 700, color: googleBlue }}>NCSSP </Box>Cohort 7
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, fontStyle: 'italic' }}>
        {c.subtitle}
      </Typography>

      <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7, mb: 4 }}>
        {c.intro}
      </Typography>

      {/* Selection funnel */}
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'white', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)', mb: 4 }}>
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5, mb: 2, display: 'block' }}>
          SELECTION FUNNEL
        </Typography>
        <Grid container spacing={1.5}>
          {c.funnel.map((stage, i) => (
            <Grid size={{ xs: 12 / 5 }} key={i}>
              <Box sx={{ textAlign: 'center', py: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: i === c.funnel.length - 1 ? googleGreen : googleBlue, lineHeight: 1 }}>
                  {stage.stat}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {stage.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Timeline + Domains */}
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'white', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)', mb: 4 }}>
        <Stack spacing={0.75} sx={{ mb: 2 }}>
          {c.timeline.map((item, i) => (
            <Stack key={i} direction="row" spacing={1} alignItems="flex-start">
              <Box sx={{ display: 'flex', alignItems: 'center', height: '1.6em', fontSize: '0.875rem', flexShrink: 0, width: 14 }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: googleBlue }} />
              </Box>
              <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6 }}>
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>
        <Divider sx={{ mb: 2.5 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5, mb: 1.5, display: 'block' }}>
          DOMAINS REPRESENTED
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {c.domains.map((d, i) => (
            <Chip key={i} label={d} size="small" sx={{ bgcolor: '#F0F2F5', borderRadius: '8px', fontSize: '0.75rem' }} />
          ))}
        </Stack>
      </Paper>

      {/* Onsite cards */}
      <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5, mb: 2, display: 'block' }}>
        THREE IMMERSIVE ONSITES
      </Typography>
      <Stack spacing={2.5} sx={{ mb: 3 }}>
        {c.onsites.map((onsite, i) => {
          const color = onsiteColors[i % onsiteColors.length];
          return (
            <Paper key={i} elevation={0} sx={{ overflow: 'hidden', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)', bgcolor: 'white' }}>
              {onsite.image ? (
                <Box
                  component="img"
                  src={onsite.image}
                  alt={`${onsite.city} onsite`}
                  sx={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'center 70%', display: 'block', borderBottom: '1px solid rgba(0,0,0,0.04)' }}
                />
              ) : (
                <Box sx={{ height: 140, bgcolor: '#E8EAED', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                  <Typography variant="caption" sx={{ color: '#9AA0A6' }}>
                    Onsite photo placeholder
                  </Typography>
                </Box>
              )}
              <Box sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                  <LocationOnIcon sx={{ color, fontSize: 18 }} />
                  <Typography variant="caption" sx={{ color, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
                    {onsite.city}
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {onsite.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {onsite.desc}
                </Typography>
              </Box>
            </Paper>
          );
        })}
      </Stack>

      <Paper elevation={0} sx={{ p: 3, bgcolor: googleBlue, color: 'white', borderRadius: '20px', textAlign: 'center' }}>
        <Typography variant="body1" sx={{ fontWeight: 500, fontStyle: 'italic' }}>
          "{c.closer}"
        </Typography>
      </Paper>
    </Box>
  );
};
