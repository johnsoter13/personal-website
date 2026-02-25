import { Box, Button } from '@mui/material';
import profilePic from '../../assets/profile-pic.jpg';
import resume from "../../files/resume.pdf";
import Container from '../Container';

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
      <Box component="div" className='introduction__text_container'>
        <Box component="p">
          Senior Frontend Engineer with 6+ years building large-scale React applications for enterprise customers. Specializes in frontend architecture, performance optimization, design systems, and cross-functional leadership.
        </Box>
        <Button onClick={downloadResume} variant="contained" color="primary">
          Download Resume
        </Button>
      </Box>
    </Container>
  )
}

export default Introduction;