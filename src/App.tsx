import './styles/global.scss';
import HomePage from './components/HomePage';
import NavBar from './components/NavBar';
import { Box } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChessPage from './components/ChessPage';
import GolfPage from './components/GolfPage';

function App() {
  return (
    <BrowserRouter>
      <Box className="App" sx={{backgroundColor: "background.default"}} component="div">
        <NavBar />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/chess" element={<ChessPage />} />
          <Route path="/golf" element={<GolfPage />} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
