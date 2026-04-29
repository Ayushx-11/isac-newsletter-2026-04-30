import { content } from "@/app/data";
import { Box, Typography, Grid, Paper, Stack } from "@mui/material";
import { googleBlue, googleRed, googleYellow, googleGreen } from "@/app/theme";
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import GroupsIcon from '@mui/icons-material/Groups';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CampaignIcon from '@mui/icons-material/Campaign';

const pillarIcons = [GroupsIcon, HandshakeIcon, CampaignIcon];
const pillarColors = [googleBlue, googleRed, googleYellow];

export const CFR = () => {
  const c = content.cfr;

  return (
    <Box sx={{ px: 4, py: 8, bgcolor: '#F8F9FA' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <VolunteerActivismIcon sx={{ color: googleRed, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 0.5 }}>
        <Box component="span" sx={{ fontWeight: 700, color: googleRed }}>{c.short}</Box> — Community Fundraising
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, fontStyle: 'italic' }}>
        {c.title}
      </Typography>

      <Box sx={{ height: 160, bgcolor: '#E8EAED', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', mb: 4 }}>
        <Typography variant="caption" sx={{ color: '#9AA0A6' }}>
          CFR community photo placeholder
        </Typography>
      </Box>

      <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7, mb: 2.5 }}>
        {c.intro}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 4 }}>
        {c.body}
      </Typography>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {c.pillars.map((p, i) => {
          const Icon = pillarIcons[i];
          const color = pillarColors[i];
          return (
            <Grid size={{ xs: 12 }} key={i}>
              <Paper elevation={0} sx={{ p: 2.5, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', bgcolor: 'white', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 48, height: 48, borderRadius: '14px', bgcolor: `${color}1A`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon sx={{ color, fontSize: 24 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.25 }}>
                    {p.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                    {p.desc}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Paper elevation={0} sx={{ p: 3, bgcolor: googleGreen, color: 'white', borderRadius: '20px', textAlign: 'center' }}>
        <Typography variant="body1" sx={{ fontWeight: 500, fontStyle: 'italic', lineHeight: 1.5 }}>
          "{c.closer}"
        </Typography>
      </Paper>
    </Box>
  );
};
