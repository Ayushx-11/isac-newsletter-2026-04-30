import { Box, Typography, Grid, Stack, IconButton, Divider, Card, CardContent } from "@mui/material";
import { LinkedIn, Twitter, Facebook, Instagram, Phone, WhatsApp, Language } from "@mui/icons-material";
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
        <Stack direction="row" spacing={3} alignItems="flex-start" justifyContent="space-between" sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ flex: 1, minWidth: 0 }}>
            <Box
              component="img"
              src={isacLogo}
              alt="ISAC Logo"
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'white',
                borderRadius: '12px',
                p: 0.5,
                flexShrink: 0
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
              Information Sharing and Analysis Center
            </Typography>
          </Stack>

          <Stack spacing={1.25} alignItems="flex-end" sx={{ flexShrink: 0 }}>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              <Box component="span" sx={{ color: 'white', fontWeight: 700, mr: 0.75 }}>Visit</Box>
              www.isacfoundation.org
            </Typography>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              <Box component="span" sx={{ color: 'white', fontWeight: 700, mr: 0.75 }}>Email</Box>
              support@isacfoundation.org
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'grey.400' }}>
              <Phone sx={{ fontSize: 18 }} />
              <Typography variant="body2">+91 8882 560 560</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'grey.400' }}>
              <WhatsApp sx={{ fontSize: 18 }} />
              <Typography variant="body2">+91 89514 99650</Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '10px' }}>
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '10px' }}>
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '10px' }}>
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { bgcolor: googleBlue }, borderRadius: '10px' }}>
                <Instagram fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </Stack>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

        <Typography variant="caption" sx={{ color: 'grey.600', display: 'block', textAlign: 'center' }}>
          © 2026 ISAC Foundation. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};
