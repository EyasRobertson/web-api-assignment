import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import StarIcon from '@mui/icons-material/Star';

const AddBookForm = (props) => {

  return (
	<Box
	  component="form"
	  sx={{
		'& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
	  }}
	  onSubmit={props.submit}
	>
		<div>
		  <TextField
			required
			id="outlined-required"
			name="title"
			label="Book Title"
			slotProps={{ inputLabel: { shrink: true } }}
			onChange={(event) => props.change(event)}
		  />
		</div>
		<div>
		  <TextField
			required
			id="outlined-required"
			name="author"
			label="Book Author"
			slotProps={{ inputLabel: { shrink: true } }}
			onChange={(event) => props.change(event)}
		  />
		</div>
		<div>
		  <TextField
			name="published"
			label="Date Published"
			slotProps={{ inputLabel: { shrink: true } }}
			type="date"
			onChange={(event) => props.change(event)}
		  />
		</div>
		<div>
			<InputLabel id="rating-label">Rating</InputLabel>
			<Select
			labelId="rating-label"
			name="rating"
			label="Book Rating"
			onChange={(event) => props.change(event)}
			>
				<MenuItem value="One"><StarIcon/></MenuItem>
				<MenuItem value="Two"><><StarIcon/><StarIcon/></></MenuItem>
				<MenuItem value="Three"><><StarIcon/><StarIcon/><StarIcon/></></MenuItem>
				<MenuItem value="Four"><><StarIcon/><StarIcon/><StarIcon/><StarIcon/></></MenuItem>
				<MenuItem value="Five"><><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></></MenuItem>
			</Select>
		</div>
		<div>
		  <TextField
			name="started"
			label="Date Started Reading"
			slotProps={{ inputLabel: { shrink: true } }}
			type="date"
			onChange={(event) => props.change(event)}
		  />
		</div>
		<div>
		  <TextField
			name="finished"
			label="Date Finished Reading"
			slotProps={{ inputLabel: { shrink: true } }}
			type="date"
			onChange={(event) => props.change(event)}
		  />
		</div>

		<div>
		  <Button
			type="submit"
			variant="contained"
			color="primary"
			sx={{
			  m: 1,
			  p: 1,
			  width: '95%'
			}}
		  >
			Add Book
		  </Button>
		</div>
	</Box>
  )
};

export default AddBookForm;
