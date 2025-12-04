import { useMemo, useState } from 'react'
import { ThemeProvider, createTheme, CssBaseline, Box, Button, IconButton, Fade, Toolbar, Typography, Stack, Paper, Grid, useMediaQuery, Tooltip } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import AddIcon from '@mui/icons-material/Add'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import { CalendarProvider } from './CalendarContext'
import CalendarGrid from './CalendarGrid'
import AddEditModal from './AddEditModal'
import TodaysTasksCard from './TodaysTasksCard'

function formatKey(date) {
  return `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2,'0')}-${date.getDate().toString().padStart(2,'0')}`
}

function App() {
  const [mode, setMode] = useState('light')
  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      background: {
        default: mode==='dark' ? '#0b1018' : '#f3f7fb',
        paper: mode==='dark' ? '#151b24' : '#ffffff'
      },
      primary: {main:'#16b6e1'}
    },
    typography: { fontFamily: 'Avenir, Roboto, Helvetica, Arial, sans-serif' },
    shape: { borderRadius: 6 }
  }), [mode])
  const [addOpen, setAddOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const todayKey = formatKey(selectedDate)
  const isMobile = useMediaQuery('(max-width:900px)')
  const dynamicMsg = `Selected: ${selectedDate.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}`

  return (
    <ThemeProvider theme={theme}>
      <CalendarProvider>
        <CssBaseline />
        {/* Center wrapper for entire dashboard */}
        <Box sx={{minHeight:'100vh', bgcolor:'background.default', px:{xs:1, sm:2}, py:0, display:'flex', justifyContent:'center', alignItems:'center'}}>
          <Box sx={{maxWidth:1100, width:'100%'}}>
            {/* Single card that visually connects header and content */}
            <Paper elevation={6} sx={{borderRadius:6, overflow:'hidden'}}>
              {/* Gradient header attached to body */}
              <Box
                sx={theme=>({
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(120deg,#0b55a0 0%,#303f9f 40%,#6a1b9a 100%)'
                    : 'linear-gradient(120deg,#0f9cf5 0%,#5563de 40%,#9b51e0 100%)',
                  px:{xs:1.5, sm:4},
                  py:1.5
                })}
              >
                <Toolbar disableGutters sx={{justifyContent:'space-between', minHeight:64, px:0}}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                      sx={theme=>({
                        display:'flex',
                        alignItems:'center',
                        bgcolor: theme.palette.mode==='dark' ? '#000000' : '#ffffff',
                        borderRadius:2,
                        p:0.7,
                        mr:1,
                        boxShadow:1
                      })}
                    >
                      <CalendarMonthIcon
                        fontSize="large"
                        sx={theme=>({
                          color: theme.palette.mode === 'dark' ? '#fdfefe' : '#0f9cf5'
                        })}
                      />
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 900,
                          color:'#fdfefe',
                          letterSpacing:1.2,
                          textTransform:'uppercase'
                        }}
                      >
                        Smart Task Calendar
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ opacity:0.9, color:'#e3f2fd' }}
                      >
                        {dynamicMsg}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Tooltip title="Toggle light / dark mode" arrow>
                      <IconButton
                        sx={{
                          ml: 1,
                          bgcolor:'rgba(255,255,255,0.18)',
                          border:'1px solid rgba(255,255,255,0.4)',
                          transition:'all .22s',
                          borderRadius:3,
                          ':hover':{
                            bgcolor:'rgba(255,255,255,0.32)',
                            transform:'translateY(-1px) scale(1.03)'
                          }
                        }}
                        onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
                        color="inherit"
                      >
                        {mode === 'light'
                          ? <DarkModeIcon fontSize="small" />
                          : <LightModeIcon fontSize="small" />}
                      </IconButton>
                    </Tooltip>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      sx={{
                        borderRadius:2,
                        minWidth:108,
                        fontWeight:600,
                        bgcolor:'#16b6e1',
                        boxShadow:'0 6px 14px rgba(0,0,0,0.18)',
                        textTransform:'none',
                        ':hover':{bgcolor:'#188dd0', transform:'translateY(-1px)', boxShadow:'0 9px 20px rgba(0,0,0,0.22)'}
                      }}
                      onClick={()=>setAddOpen(true)}
                    >
                      Add New
                    </Button>
                  </Stack>
                </Toolbar>
              </Box>
              {/* Main content: calendar and selected-day tasks, visually attached to header */}
              <Box sx={{bgcolor:'background.paper', px:{xs:1.2, sm:2.5}, py:{xs:1.5, sm:3}}}>
                <Grid container spacing={3} justifyContent="center" alignItems="stretch">
                  <Grid item xs={12} md={7}>
                    <Box
                      sx={theme=>({
                        width:'100%',
                        height:420,
                        borderRadius:3,
                        border:`1px solid ${theme.palette.divider}`,
                        bgcolor: theme.palette.background.paper,
                        p:{xs:1, sm:1.5}
                      })}
                    >
                      <CalendarGrid selectedDate={selectedDate} onSelectDate={setSelectedDate} />
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={5}>
                    <TodaysTasksCard selectedDate={selectedDate} />
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Box>
        </Box>
        <AddEditModal open={addOpen} onClose={()=>setAddOpen(false)} date={todayKey} />
      </CalendarProvider>
    </ThemeProvider>
  )
}

export default App
