import { Box } from '@mui/material';
import Introduction from '../Introduction';
import Title from '../Title';
import Projects from '../Projects';

const HomePage = () => {
  return (
    <Box component="main" >
      <Title />
      <Introduction />
      <Projects />
    </Box>
  )
};

export default HomePage;