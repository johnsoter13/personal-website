import { Box, Button, Typography } from '@mui/material';
import profilePic from '../../assets/profile-pic.jpg';
import resume from "../../files/resume.pdf";
import Container from '../Container';
import DownloadIcon from '@mui/icons-material/Download';

const Introduction = () => {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'resume.pdf';
    link.click();
  }

  return (
    <Container>
      <Box component="div" className='introduction__image__container'>
        <img src={profilePic} alt="Profile" />
      </Box>
      <Box component="div" className='introduction__text__container'>
        <Typography variant="h4" component="p" color='text.primary'>
          Senior Frontend Engineer with 6+ years building large-scale React applications for enterprise customers. Specializes in frontend architecture, performance optimization, design systems, and cross-functional leadership.
        </Typography>
        <Button onClick={downloadResume} variant="contained" color="primary">
          <DownloadIcon className='introduction__text__container--icon'/> Download Resume
        </Button>
      </Box>
    </Container>
  )
}

export default Introduction;