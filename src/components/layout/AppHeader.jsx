import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { useState } from 'react'
import { useThemeMode } from '../../hooks/useThemeMode'
import { useUserProfile } from '../../hooks/useUserProfile'
import { GlassSurface } from '../ui/GlassSurface'

/**
 * Top bar: brand, theme toggle, avatar + profile menu (rename via dialog).
 */
export function AppHeader() {
  const theme = useTheme()
  const { mode, toggleMode } = useThemeMode()
  const { userName, setUserName } = useUserProfile()
  const [anchor, setAnchor] = useState(null)
  const [nameOpen, setNameOpen] = useState(false)
  const [draft, setDraft] = useState(userName)

  const openMenu = (e) => setAnchor(e.currentTarget)
  const closeMenu = () => setAnchor(null)

  const openRename = () => {
    setDraft(userName)
    setNameOpen(true)
    closeMenu()
  }

  const saveName = () => {
    setUserName(draft)
    setNameOpen(false)
  }

  const initials = userName
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <GlassSurface
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.75,
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ textAlign: 'left' }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.03em',
              background: `linear-gradient(120deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Flowboard
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Tasks, columns, and momentum — in one calm surface.
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title={mode === 'dark' ? 'Light mode' : 'Dark mode'}>
            <IconButton
              onClick={toggleMode}
              sx={{
                border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
                borderRadius: 2,
              }}
              aria-label="Toggle color mode"
            >
              {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
            </IconButton>
          </Tooltip>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            onClick={openMenu}
            sx={{
              cursor: 'pointer',
              pl: 1,
              pr: 1.5,
              py: 0.5,
              borderRadius: 999,
              border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.06),
              },
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openMenu(e)
              }
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: '0.85rem',
                fontWeight: 700,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'left' }}>
              <Typography variant="subtitle2" lineHeight={1.2}>
                {userName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Workspace owner
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </GlassSurface>

      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={closeMenu}>
        <MenuItem onClick={openRename}>
          <PersonOutlineIcon fontSize="small" sx={{ mr: 1, opacity: 0.7 }} />
          Edit display name
        </MenuItem>
      </Menu>

      <Dialog open={nameOpen} onClose={() => setNameOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Display name</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            fullWidth
            label="Name"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveName()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNameOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveName}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
