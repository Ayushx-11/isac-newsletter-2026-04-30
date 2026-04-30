import { content } from "@/app/data";
import { Box, Typography, Stack, Chip, Avatar } from "@mui/material";
import { googleBlue, googleRed, googleYellow, googleGreen } from "@/app/theme";
import ArticleIcon from '@mui/icons-material/Article';
import isacLogo from 'figma:asset/b54b36cf0165ba3536c28b99939d97565e6af45f.png';

export const Header = () => {
  return (
    <header>
      {/* Google Color Bar */}
      <Box sx={{ display: 'flex', height: 6, width: '100%' }}>
        <Box sx={{ flex: 1, bgcolor: googleBlue }} />
        <Box sx={{ flex: 1, bgcolor: googleRed }} />
        <Box sx={{ flex: 1, bgcolor: googleYellow }} />
        <Box sx={{ flex: 1, bgcolor: googleGreen }} />
      </Box>

      <Box sx={{ px: 4, py: 8, bgcolor: 'white' }}>
        {/* Top Brand Line */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 6 }}>
           <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box
                component="img"
                src={isacLogo}
                alt="ISAC Logo"
                sx={{ width: 32, height: 32 }}
              />
              <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                ISAC Newsletter
              </Typography>
           </Stack>
           <Chip label={content.header.date} size="small" variant="outlined" sx={{ borderRadius: '12px', borderColor: 'divider', color: 'text.secondary' }} />
        </Stack>

        {/* Hero Title */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h1" component="div" sx={{ fontWeight: 400, color: 'text.primary', lineHeight: 1.1, fontSize: { xs: '2.25rem', sm: '2.75rem' } }}>
            Q4 of 2025-26
          </Typography>
          <Typography variant="h1" component="div" sx={{ fontWeight: 700, color: googleBlue, lineHeight: 1.1, fontSize: { xs: '3rem', sm: '3.5rem' } }}>
            Update
          </Typography>
        </Box>

        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 480, fontSize: '1.1rem', lineHeight: 1.6, mb: 4 }}>
          {content.header.subLogoText}.<br />
          New programs, new partnerships, and the next chapter of CCIO training, NCSSP scholars, and community fundraising.
        </Typography>

        {/* Table of Contents / Highlights */}
        <Box sx={{ p: 3, bgcolor: 'background.default', borderRadius: '16px' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1, mb: 1, display: 'block' }}>
                In this issue
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                <Chip label="Q4 2025-26 Update" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
                <Chip label="NCSSP Cohort 7" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
                <Chip label="New CCIO Program" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
                <Chip label="New MOUs" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
                <Chip label="Impact Advocacy" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
                <Chip label="CFR" onClick={() => {}} sx={{ bgcolor: 'white', borderRadius: '12px' }} size="small" />
            </Stack>
        </Box>
      </Box>
    </header>
  );
};