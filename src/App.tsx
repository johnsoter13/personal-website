import './styles/global.scss';
import Home from './components/Home';
import NavBar from './components/NavBar';
import { Box } from '@mui/material';

function App() {
  return (
    <Box className="App" sx={{backgroundColor: "background.default"}} component="div">
      <NavBar />
      <Home />
    </Box>
  );
}

export default App;
