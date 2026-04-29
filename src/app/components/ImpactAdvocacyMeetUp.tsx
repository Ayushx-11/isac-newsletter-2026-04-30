import { content } from "@/app/data";
import { Box, Typography, Stack } from "@mui/material";
import { googleYellow } from "@/app/theme";
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';

export const ImpactAdvocacyMeetUp = () => {
  const c = content.impactAdvocacy;

  return (
    <Box sx={{ px: 4, py: 8, bgcolor: 'white' }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <RecordVoiceOverIcon sx={{ color: googleYellow, fontSize: 24 }} />
        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
          {c.eyebrow}
        </Typography>
      </Stack>
      <Typography variant="h3" sx={{ fontWeight: 400, mb: 3 }}>
        {c.title}
      </Typography>

      <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7, mb: 2 }}>
        {c.intro}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
        {c.body}
      </Typography>
    </Box>
  );
};
