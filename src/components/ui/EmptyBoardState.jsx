import { Box, Button, Stack, Typography } from '@mui/material'
import { motion } from 'motion/react'

/**
 * Friendly empty state when there are no tasks (with simple inline illustration).
 */
export function EmptyBoardState({ onAddClick }) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      sx={{
        py: { xs: 6, md: 10 },
        px: 2,
        textAlign: 'center',
        maxWidth: 440,
        mx: 'auto',
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 200 160"
        sx={{
          width: { xs: 180, sm: 220 },
          height: 'auto',
          mx: 'auto',
          mb: 3,
          opacity: 0.92,
        }}
        aria-hidden
      >
        <defs>
          <linearGradient id="emptyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <rect
          x="24"
          y="28"
          width="152"
          height="104"
          rx="16"
          fill="url(#emptyGrad)"
          fillOpacity="0.15"
        />
        <rect
          x="40"
          y="48"
          width="120"
          height="10"
          rx="5"
          fill="currentColor"
          className="MuiTypography-root"
          opacity="0.2"
        />
        <rect
          x="40"
          y="68"
          width="88"
          height="10"
          rx="5"
          fill="currentColor"
          opacity="0.12"
        />
        <rect
          x="40"
          y="88"
          width="100"
          height="10"
          rx="5"
          fill="currentColor"
          opacity="0.12"
        />
        <circle cx="100" cy="122" r="14" fill="#8b5cf6" fillOpacity="0.35" />
        <path
          d="M96 122l4 4 8-10"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Your board is clear
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
        Capture work in tidy columns, priorities, and due dates. Add your first task
        to see the board come alive.
      </Typography>
      <Stack direction="row" justifyContent="center" gap={1}>
        <Button variant="contained" size="large" onClick={onAddClick}>
          New task
        </Button>
      </Stack>
    </Box>
  )
}
