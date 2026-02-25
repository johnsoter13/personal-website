import { Box } from '@mui/material';
import Introduction from '../Introduction';
import Title from '../Title';
import Projects from '../Projects';

const Home = () => {
  return (
    <Box component="main" >
      <Title />
      <Introduction />
      <Projects />
    </Box>
  )
};

export default Home;