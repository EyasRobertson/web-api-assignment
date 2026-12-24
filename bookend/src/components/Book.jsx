import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneIcon from '@mui/icons-material/Done';
import StarIcon from '@mui/icons-material/Star';
import HeartIcon from '@mui/icons-material/Favorite'

const Book = (props) => {
	
	const rateNum = props.rating;
	
	
	
    
    return (
		<Grid key={props.id} size={{ xs: 8, sm:6, md: 4 }}>
			<Card
				sx={{
				  backgroundColor: props.done ? 'darkgreen' : 'lightgreen',
				  padding: '20px',
				}}
			>
				<CardHeader
				  title={props.title}
				  sx={{
					backgroundColor: 'white',
					borderRadius: '3px',
					padding: '20px',
					textAlign: 'center'
				  }}
				/>
				<CardContent >
					<Box
						sx={{
						  display: 'flex',
						  justifyContent: 'center',
						  alignItems: 'baseline',
						  mb: 2,
						  padding: '10px',
						  color: props.done ? 'white' : 'black'
						}}
					>
						<Typography
						  component="p"
						  variant="subtitle2"
						  color="text.primary"
						>
						  Author: {props.author}
						</Typography>
					</Box>
					<Box
						sx={{
						  display: 'flex',
						  justifyContent: 'center',
						  alignItems: 'baseline',
						  mb: 2,
						  padding: '5px',
						  color: props.done ? 'white' : 'black'
						}}
					>
						<Typography
						  component="p"
						  variant="subtitle"
						  color="text.primary"
						>
							{props.rating == "One" ? <StarIcon/>: props.rating == "Two" ?<><StarIcon/><StarIcon/></>:props.rating == "Three" ? <><StarIcon/><StarIcon/><StarIcon/></>:props.rating == "Four" ?<><StarIcon/><StarIcon/><StarIcon/><StarIcon/></> :<><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></>}
						</Typography>
					</Box>
					<Box
						sx={{
						  display: 'flex',
						  justifyContent: 'center',
						  alignItems: 'baseline',
						  mb: 2,
						  padding: '10px',
						  color: props.done ? 'white' : 'black'
						}}
					>
						<Typography
						  component="p"
						  variant="subtitle"
						  color="text.primary"
						>
							Published: {props.published}
							<br/>
							Started: {props.started_reading} 
							<br/>
							Finished: {props.finished_reading}
						</Typography>
					</Box>
				</CardContent>
				<CardActions
				  sx={{
					justifyContent: 'space-between',
					padding: '20px'
				  }}
				>
					<Button
						variant="contained"
						size="small"
						color="success"
						onClick={props.markDone}
					>
					<DoneIcon/>
					</Button>
					<Button
						variant="filled"
						size="small"
						color="error"
						onClick={props.favouriteBook}
					>
						<HeartIcon/>
					</Button>
					<Button
						variant="contained"
						size="small"
						color="error"
						onClick={props.deleteBook}
					>
						<DeleteIcon/>
					</Button>
				</CardActions>
			</Card>
		</Grid>
    )
}

export default Book;