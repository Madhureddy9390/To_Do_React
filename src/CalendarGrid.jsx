import { useState } from 'react'
import { Box, IconButton, Typography, Fade, Tooltip } from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { useCalendar } from './CalendarContext'
import { categories } from './calendarCategories'

function getMonthMatrix(year, month) {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const matrix = []
  let week = []
  let dayOfWeek = firstDay.getDay()
  for (let i = 0; i < dayOfWeek; i++) week.push(null)
  for (let day = 1; day <= lastDay.getDate(); day++) {
    week.push(new Date(year, month, day))
    if (week.length === 7) { matrix.push(week); week = [] }
  }
  while (week.length > 0 && week.length < 7) week.push(null)
  if (week.length) matrix.push(week)
  return matrix
}
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
function formatKey(date) {
  return `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2,'0')}-${date.getDate().toString().padStart(2,'0')}`
}
export default function CalendarGrid({ selectedDate, onSelectDate }) {
  const [today] = useState(() => new Date())
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const { data } = useCalendar()

  function handlePrevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) } else { setViewMonth(m => m - 1) }
  }
  function handleNextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) } else { setViewMonth(m => m + 1) }
  }
  const monthMatrix = getMonthMatrix(viewYear, viewMonth)
  const monthName = new Date(viewYear, viewMonth).toLocaleString('default',{month:'long',year:'numeric'})
  const isSameDay = (a,b)=>a?.getDate()===b?.getDate()&&a?.getMonth()===b?.getMonth()&&a?.getFullYear()===b?.getFullYear()

  return (
    <Fade in timeout={400}>
      <Box sx={{ width:'100%', maxWidth:900, mx:'auto', bgcolor:'transparent'}}>
        {/* Month + nav */}
        <Box display="flex" width="100%" alignItems="center" mb={2} gap={3} justifyContent="center">
          <IconButton size="small" color="primary" onClick={handlePrevMonth} sx={{border:'1.5px solid #e0e6ed', bgcolor:'background.paper', borderRadius:2}}><ChevronLeftIcon /></IconButton>
          <Typography variant="h5" fontWeight={800} sx={{fontSize:{xs:20,sm:24},letterSpacing:0.5}}>{monthName}</Typography>
          <IconButton size="small" color="primary" onClick={handleNextMonth} sx={{border:'1.5px solid #e0e6ed', bgcolor:'background.paper', borderRadius:2}}><ChevronRightIcon /></IconButton>
        </Box>
        {/* Day labels */}
        <Box display="flex" width="100%" mb={1.5} gap={1}>
          {dayLabels.map(day => (
            <Box key={day} flex={1} minWidth={0} textAlign="center">
              <Typography variant="body2" fontWeight={700} sx={{color:'#757575',fontSize:15}}>{day}</Typography>
            </Box>
          ))}
        </Box>
        {/* Calendar days */}
        {monthMatrix.map((week, i) => (
          <Box key={i} display="flex" width="100%" mb={1.5} gap={1}>
            {week.map((date, j) => {
              const key = date ? formatKey(date) : null
              const entries = key && data[key] ? data[key] : []
              const preview = entries.slice(0, 2)
              const extraCount = entries.length > 2 ? entries.length - 2 : 0
              const isToday = date && isSameDay(date,today)
              const isSelected = date && isSameDay(date,selectedDate)
              return (
                <Box
                  key={j}
                  flex={1}
                  minWidth={0}
                  display="flex"
                  justifyContent="center"
                  alignItems="flex-start"
                >
                  {date ? (
                    <Box
                      onClick={() => onSelectDate && onSelectDate(date)}
                      sx={{
                        borderRadius: 3,
                        border: isToday?'2.4px solid #27c1fa':isSelected?'2px solid #b8d9f5':'1.5px solid #e1e9ef',
                        bgcolor: 'background.paper',
                        width: {xs:46,sm:62,md:88},
                        height: {xs:32,sm:38,md:46},
                        minWidth:38,
                        minHeight:28,
                        position:'relative',
                        cursor: 'pointer',
                        display:'flex', flexDirection:'column', alignItems:'flex-start',
                        boxSizing:'border-box',
                        transition: 'border .15s, box-shadow .18s',
                        boxShadow: isToday?'0 0 0 2.8px #46d7ff44':'none',
                        ':hover':{
                          borderColor:'#27c1fa',
                          boxShadow:'0 3px 18px 0 #49c7fd16',
                          bgcolor: isToday?'#f2faff':'#f7fbff',
                        },
                      }}
                    >
                      <Typography variant="body2" fontWeight={700} sx={{color:'#276077',pl:1,pt:0.6, fontSize:{xs:15,sm:16}}}>{date.getDate()}</Typography>
                      {/* Preview dots */}
                      <Box sx={{position:'absolute', right:7, bottom:6, display:'flex', gap:0.5, alignItems:'center'}}>
                        {preview.map((e, idx) => {
                          const p = e.priority || 'medium'
                          const priorityColor =
                            p === 'high' ? '#d32f2f' :
                            p === 'low' ? '#388e3c' :
                            '#f9a825'
                          return (
                          <Tooltip title={e.title} arrow key={e.id}>
                            <Box
                              sx={{
                                width:9, height:9,
                                borderRadius:'50%',
                                bgcolor: priorityColor,
                                border:'2px solid #fff',
                                boxShadow:'0 0 0 1px #0001',
                              }}
                            />
                          </Tooltip>
                          )
                        })}
                        {extraCount>0 && (
                          <Box sx={{ml:0.5, bgcolor:'#b9c0cb',borderRadius:'10px', color:'#234', px:0.5, fontWeight:700, fontSize:11, lineHeight:1, minWidth:16, textAlign:'center'}}>
                            +{extraCount}
                          </Box>
                        )}
                      </Box>
                    </Box>
                  ) : (
                    <Box sx={{ height: {xs:32,sm:38,md:46}, width: '100%' }} />
                  )}
                </Box>
              )
            })}
          </Box>
        ))}
      </Box>
    </Fade>
  )
}
