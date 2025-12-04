import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, Box, Typography, FormControl, InputLabel, Select, Stack } from '@mui/material'
import { categories } from './calendarCategories'
import { useCalendar } from './CalendarContext'

export default function AddEditModal({open, onClose, date}) {
  const { addEntry } = useCalendar()
  const [category, setCategory] = useState('todo')
  const [priority, setPriority] = useState('medium')
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
   const [titleError, setTitleError] = useState('')

  const handleAdd = () => {
    if (!title.trim()) {
      setTitleError('Title is required')
      return
    }
    addEntry(date, {
      type: category,
      title,
      desc,
      color: categories.find(c=>c.value===category).color,
      priority,
      category,
    })
    setTitle(''); setDesc(''); setCategory('todo'); setTitleError('')
    onClose()
  }
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>
        <Box sx={{bgcolor:categories.find(c=>c.value===category).color, p:1, borderRadius:2, mb:1, color:'#fff', textAlign:'center'}}>
          Add {categories.find(c=>c.value===category).label}
        </Box>
        {date && (
          <Typography variant="caption" sx={{display:'block', mt:0.5, color:'text.secondary', textAlign:'center'}}>
            For date: {date}
          </Typography>
        )}
      </DialogTitle>
      <DialogContent dividers sx={{ pt: 2 }}>
        <Stack direction={{xs:'column', sm:'row'}} spacing={1.5} sx={{mb:2}}>
          <FormControl variant="outlined" margin="dense" fullWidth>
            <InputLabel id="add-type-label">Type</InputLabel>
            <Select
              labelId="add-type-label"
              label="Type"
              value={category}
              onChange={e=>setCategory(e.target.value)}
              fullWidth
            >
              {categories.map(c=>(<MenuItem value={c.value} key={c.value}>{c.label}</MenuItem>))}
            </Select>
          </FormControl>
          <FormControl variant="outlined" margin="dense" fullWidth>
            <InputLabel id="priority-label">Priority</InputLabel>
            <Select
              labelId="priority-label"
              label="Priority"
              value={priority}
              onChange={e=>setPriority(e.target.value)}
              fullWidth
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </Select>
          </FormControl>
        </Stack>
        <TextField
          variant="outlined"
          margin="dense"
          fullWidth
          label="Title"
          value={title}
          onChange={e=>{setTitle(e.target.value); if (titleError) setTitleError('')}}
          sx={{mb:2}}
          error={!!titleError}
          helperText={titleError}
        />
        <TextField
          variant="outlined" margin="dense" fullWidth
          label="Description" multiline minRows={2} value={desc} onChange={e=>setDesc(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleAdd}
          sx={{bgcolor:categories.find(c=>c.value===category).color}}
        >
          Add
        </Button>
      </DialogActions>
    </Dialog>
  )
}
