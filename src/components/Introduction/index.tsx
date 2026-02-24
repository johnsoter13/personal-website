import { Box } from '@mui/material';
import profilePic from '../../assets/profile-pic.jpg';

const Introduction = () => {
  return (
    <Box component="div" className='introduction' >
      <Box component="div" className='introduction__container'>
        <img className='introduction__container--image' src={profilePic} alt="Profile" />
      </Box>
      <Box component="div" className='introduction--text'>
        <p>Senior Frontend Engineer with 6+ years building large-scale React applications for enterprise customers. Specializes in frontend architecture, performance optimization, design systems, and cross-functional leadership.</p>
      </Box>
    </Box>
  )
}

export default Introduction;