import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Box, Typography, Chip, TextField, MenuItem, Fade, Button, Stack, FormControl, InputLabel, Select, Checkbox } from '@mui/material'
import { categories } from './calendarCategories'
import { useCalendar } from './CalendarContext'
import AddEditModal from './AddEditModal'

export default function DayDetailsModal({open, onClose, date}) {
  const { data, toggleDone } = useCalendar()
  const entries = data[date]||[]
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [addOpen, setAddOpen] = useState(false)
  const show = entries.filter(e=>(!search||e.title.toLowerCase().includes(search.toLowerCase())||e.desc.toLowerCase().includes(search.toLowerCase())) && (filter==='all' || e.category===filter))

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth TransitionComponent={Fade} transitionDuration={400}>
      <DialogTitle>
        <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
          <span>Details for <b>{date}</b></span>
          <Button variant="contained" size="small" onClick={()=>setAddOpen(true)}>Add</Button>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb:2 }} alignItems={{xs:'stretch',sm:'center'}}>
          <TextField
            label="Search"
            value={search}
            onChange={e=>setSearch(e.target.value)}
            size="small"
            sx={{ flex: 1 }}
          />
          <FormControl size="small" fullWidth={true} sx={{ minWidth: 120, maxWidth:170 }}>
            <InputLabel id="filter-type-label" shrink>Type</InputLabel>
            <Select
              labelId="filter-type-label"
              value={filter}
              label="Type"
              onChange={e=>setFilter(e.target.value)}
              displayEmpty
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map(c=>(<MenuItem value={c.value} key={c.value}>{c.label}</MenuItem>))}
            </Select>
          </FormControl>
        </Stack>
        {!show.length && <Typography sx={{ opacity:.7, mt:2, mb:2 }}>No entries.</Typography>}
        {show.map(e=>{
          const p = e.priority || 'medium'
          const priorityColor =
            p === 'high' ? '#d32f2f' :
            p === 'low' ? '#388e3c' :
            '#f9a825'
          const categoryDef = categories.find(c=>c.value===e.category)
          const isDone = !!e.done
          return (
          <Box
            mb={2}
            key={e.id}
            p={2}
            borderRadius={2}
            boxShadow={2}
            bgcolor={priorityColor+"20"}
            display="flex"
            alignItems="start"
            gap={2}
            position="relative"
            sx={{
              opacity: isDone ? 0.6 : 1
            }}
          >
            <Checkbox
              size="small"
              checked={isDone}
              onChange={()=>toggleDone(date, e.id)}
              sx={{mt:0.5}}
            />
            <Box flex={1}>
              <Typography
                fontWeight={600}
                sx={{
                  color: isDone ? '#555' : priorityColor,
                  textDecoration: isDone ? 'line-through' : 'none'
                }}
              >
                {e.title}
                {categoryDef && (
                  <Chip
                    label={categoryDef.label}
                    size="small"
                    sx={{ml:1, bgcolor:'#fff', color:'#555', border:`1px solid ${priorityColor}55`}}
                  />
                )}
              </Typography>
              {e.desc && <Typography fontSize={14} sx={{opacity:.75}}>{e.desc}</Typography>}
            </Box>
          </Box>
          )
        })}
      </DialogContent>
      <AddEditModal open={addOpen} onClose={()=>setAddOpen(false)} date={date} />
    </Dialog>
  )
}
