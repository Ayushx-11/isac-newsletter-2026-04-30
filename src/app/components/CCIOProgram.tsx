import { content } from "@/app/data";
import { Box, Typography, Grid, Paper, Stack, Chip, Divider } from "@mui/material";
import { googleBlue, googleRed, googleYellow, googleGreen } from "@/app/theme";
import VerifiedIcon from '@mui/icons-material/Verified';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const offeringColors = [googleBlue, googleGreen, googleYellow, googleRed];

export const CCIOProgram = () => {
  const c = content.ccioProgram;

  return (
    <Box sx={{ px: 4, py: 8, bgcolor: '#F8F9FA' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <VerifiedIcon sx={{ color: googleBlue, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 2 }}>
        <Box component="span" sx={{ fontWeight: 700, color: googleBlue }}>The New </Box>CCIO Program
      </Typography>

      <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7, mb: 3 }}>
        {c.intro}
      </Typography>

      <Paper elevation={0} sx={{ p: 3, bgcolor: googleBlue, color: 'white', borderRadius: '20px', mb: 4 }}>
        <Typography variant="body1" sx={{ fontWeight: 500, lineHeight: 1.5, fontStyle: 'italic' }}>
          "{c.promise}"
        </Typography>
      </Paper>

      <Box sx={{ height: 160, bgcolor: '#E8EAED', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', mb: 4 }}>
        <Typography variant="caption" sx={{ color: '#9AA0A6' }}>
          CCIO training photo placeholder
        </Typography>
      </Box>

      {/* Curriculum */}
      <Paper elevation={0} sx={{ p: 3, bgcolor: 'white', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.06)', mb: 4 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5 }}>
            CURRICULUM
          </Typography>
          <Chip label={c.training.label} size="small" sx={{ bgcolor: `${googleBlue}1A`, color: googleBlue, fontWeight: 700, borderRadius: '8px' }} />
        </Stack>
        <Stack spacing={1.25}>
          {c.training.modules.map((m, i) => (
            <Stack key={i} direction="row" spacing={1.25} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: googleGreen, fontSize: 18, mt: 0.2 }} />
              <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                {m}
              </Typography>
            </Stack>
          ))}
        </Stack>
        <Divider sx={{ my: 2.5 }} />
        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
          {c.training.kit}
        </Typography>
      </Paper>

      {/* Offerings */}
      <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1.5, mb: 2, display: 'block' }}>
        PROGRAM OFFERINGS & FEES
      </Typography>
      <Stack spacing={2} sx={{ mb: 3 }}>
        {c.offerings.map((o, i) => {
          const color = offeringColors[i % offeringColors.length];
          return (
            <Paper key={i} elevation={0} sx={{ p: 3, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', bgcolor: 'white', position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', bgcolor: color }} />
              <Stack direction="row" alignItems="flex-start" justifyContent="space-between" sx={{ mb: 1.5 }}>
                <Box sx={{ flex: 1 }}>
                  <Chip label={o.tag} size="small" sx={{ bgcolor: `${color}1A`, color, fontWeight: 700, borderRadius: '8px', mb: 1, fontSize: '0.65rem', height: 20 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
                    {o.name}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right', ml: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color }}>
                    {o.fee}
                  </Typography>
                </Box>
              </Stack>
              <Stack spacing={0.5} sx={{ mt: 1.5 }}>
                {o.items.map((item, j) => (
                  <Stack key={j} direction="row" spacing={1} alignItems="flex-start">
                    <Box sx={{ display: 'flex', alignItems: 'center', height: '1.5em', fontSize: '0.875rem', flexShrink: 0 }}>
                      <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: color }} />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              {o.eligibility && (
                <Box sx={{ mt: 2, p: 1.5, bgcolor: '#FFF8E1', borderRadius: '10px', border: '1px solid #FFE082' }}>
                  <Typography variant="caption" sx={{ color: '#5F4100', fontWeight: 600 }}>
                    Eligibility: {o.eligibility}
                  </Typography>
                </Box>
              )}
            </Paper>
          );
        })}
      </Stack>

      <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#F0F2F5', borderRadius: '14px', border: '1px solid rgba(0,0,0,0.06)' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1, display: 'block', mb: 0.5 }}>
          CERTIFICATION VALIDITY
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.5 }}>
          {c.validity}
        </Typography>
      </Paper>
    </Box>
  );
};
