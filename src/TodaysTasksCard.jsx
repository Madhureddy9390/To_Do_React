import { Paper, Typography, Box, Stack, Checkbox } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import { useCalendar } from './CalendarContext'

function formatKey(date) { // yyyy-mm-dd
  return `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2,'0')}-${date.getDate().toString().padStart(2,'0')}`
}
export default function TodaysTasksCard({ selectedDate }) {
  const { data, toggleDone } = useCalendar()
  const base = selectedDate || new Date()
  const key = formatKey(base)
  const entries = (data[key] || []).slice().sort((a,b)=>{
    const order = {high:0, medium:1, low:2}
    return (order[a.priority||'medium'] ?? 1) - (order[b.priority||'medium'] ?? 1)
  })
  const completedCount = entries.filter(e=>e.done).length

  return (
    <Paper sx={{p:{xs:2,sm:4}, borderRadius:4, boxShadow:3, height:420, display:'flex',flexDirection:'column', alignItems:'stretch'}}>
      <Typography variant="h6" fontWeight={800}>Selected Day Tasks</Typography>
      <Typography variant="body2" color="text.secondary" sx={{mb:3}}>
        {entries.length ? `${completedCount} of ${entries.length} completed` : '0 of 0 completed'}
      </Typography>
      {!entries.length && (
        <Box flex={1} display="flex" flexDirection="column" alignItems="center" justifyContent="center" mt={5}>
          <CalendarMonthIcon sx={{fontSize:52, color:'#bac0cb', opacity:0.6,mb:1}} />
          <Typography color="#96a1b3" sx={{fontWeight:600,opacity:.8}}>No tasks for today</Typography>
        </Box>
      )}
      {!!entries.length && (
        <Box sx={{flex:1, mt:1, overflowY:'auto', pr:0.5}}>
          <Stack spacing={1}>
            {entries.map((e,i)=>{
              const p = e.priority || 'medium'
              const priorityColor =
                p === 'high' ? '#d32f2f' :
                p === 'low' ? '#388e3c' :
                '#f9a825'
              const isDone = !!e.done
              return (
              <Paper
                key={e.id}
                variant="outlined"
                sx={{
                  borderLeft:`6px solid ${priorityColor}`,
                  boxShadow:1,
                  px:2,
                  py:1,
                  borderRadius:2,
                  display:'flex',
                  alignItems:'center',
                  transition:'background .15s, transform .12s, box-shadow .12s, opacity .15s',
                  bgcolor: isDone ? 'rgba(0,0,0,0.04)' : 'background.paper',
                  opacity: isDone ? 0.6 : 1,
                  ':hover':{bgcolor:'rgba(22,181,225,0.06)', transform:'translateY(-1px)', boxShadow:3}
                }}
              >
                <Checkbox
                  size="small"
                  checked={isDone}
                  onChange={()=>toggleDone(key, e.id)}
                  sx={{mr:1}}
                />
                <Typography
                  sx={{
                    fontWeight:700,
                    fontSize:15,
                    color: isDone ? '#888' : priorityColor,
                    pr:1,
                    textDecoration: isDone ? 'line-through' : 'none'
                  }}
                >
                  {e.title}
                </Typography>
                <Box sx={{flex:1}} />
                {e.priority && (
                  <Typography variant="caption" sx={{ mr:1, fontWeight:700, color: priorityColor, textTransform:'capitalize'}}>
                    {e.priority}
                  </Typography>
                )}
                <Typography variant="caption" fontWeight={600} sx={{ textTransform:'capitalize', color:'#888', mr:1 }}>{e.category}</Typography>
              </Paper>
              )
            })}
          </Stack>
        </Box>
      )}
    </Paper>
  )
}
