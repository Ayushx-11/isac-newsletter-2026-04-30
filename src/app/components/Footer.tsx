import { Box, Typography, Grid, Stack, IconButton, Divider, Card, CardContent } from "@mui/material";
import { LinkedIn, Twitter, Facebook, Instagram, Email, Phone, Language } from "@mui/icons-material";
import { googleBlue, googleRed, googleYellow, googleGreen } from "@/app/theme";
import isacLogo from 'figma:asset/b54b36cf0165ba3536c28b99939d97565e6af45f.png';

export const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'background.default' }}>
      {/* Recognition Wall — NCSSP Cohort 7 */}
      <Box sx={{ px: 4, py: 8, bgcolor: '#F8F9FA' }}>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
          <Language sx={{ color: googleGreen, fontSize: 32 }} />
          <Typography variant="h4" sx={{ fontWeight: 300 }}>
            Community <Box component="span" sx={{ fontWeight: 700 }}>Impact</Box>
          </Typography>
        </Stack>

        <Card
          elevation={0}
          sx={{
            bgcolor: 'white',
            borderRadius: '24px',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            overflow: 'hidden'
          }}
        >
          <CardContent sx={{ p: 6, textAlign: 'center', position: 'relative' }}>
            <Box sx={{ position: 'absolute', top: 24, right: 24, display: 'flex', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: googleBlue }} />
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: googleRed }} />
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: googleYellow }} />
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: googleGreen }} />
            </Box>

            <Typography variant="overline" sx={{ color: googleGreen, fontWeight: 700, mb: 2, display: 'block' }}>
              Recognition Wall
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: '5rem',
                fontWeight: 700,
                color: googleBlue,
                lineHeight: 1,
                mb: 2
              }}
            >
              34
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
              Scholars Graduated
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              NCSSP Cohort 7
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Footer Bottom */}
      <Box sx={{ px: 4, py: 6, bgcolor: '#202124', color: '#F8F9FA' }}>
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  component="img"
                  src={isacLogo}
                  alt="ISAC Logo"
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: 'white',
                    borderRadius: '12px',
                    p: 0.5
                  }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Information Sharing and Analysis Center</Typography>
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3} alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
              <Stack spacing={2} alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'grey.400' }}>
                  <Phone sx={{ fontSize: 18 }} />
                  <Typography variant="body2">National Helpline</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'grey.400' }}>
                  <Email sx={{ fontSize: 18 }} />
                  <Typography variant="body2">support@isacfoundation.org</Typography>
                </Stack>
              </Stack>

              <Stack direction="row" spacing={1}>
                <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '12px' }}>
                  <LinkedIn />
                </IconButton>
                <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '12px' }}>
                  <Twitter />
                </IconButton>
                <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '12px' }}>
                  <Facebook />
                </IconButton>
                <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '12px' }}>
                  <Instagram />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

        <Typography variant="caption" sx={{ color: 'grey.600', display: 'block', textAlign: 'center' }}>
          © 2026 ISAC Foundation. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};
