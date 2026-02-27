import { Box, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { GAME_TYPE_DATA } from "./types";

const ChessData = () => {
  const [chessData, setChessData] = useState([] as Array<GAME_TYPE_DATA>); 

  useEffect(() => {
    fetchChessData();
  }, []);

  const fetchChessData = async () => {
    try {
      const response = await fetch('https://api.chess.com/pub/player/idontdrinksoda/stats');
      const data = await response.json();

      const rows: Array<GAME_TYPE_DATA> = [
        { id: 1, gameType: 'Bullet', currentRating: data.chess_bullet.last.rating, highestRating: data.chess_bullet.best.rating, win: data.chess_bullet.record.win, loss: data.chess_bullet.record.loss, draw: data.chess_bullet.record.draw },
        { id: 2, gameType: 'Blitz', currentRating: data.chess_blitz.last.rating, highestRating: data.chess_blitz.best.rating, win: data.chess_blitz.record.win, loss: data.chess_blitz.record.loss, draw: data.chess_blitz.record.draw },
        { id: 3, gameType: 'Rapid', currentRating: data.chess_rapid.last.rating, highestRating: data.chess_rapid.best.rating, win: data.chess_rapid.record.win, loss: data.chess_rapid.record.loss, draw: data.chess_rapid.record.draw },
      ]

      setChessData(rows)
    } catch (error) {
      console.error('Error fetching chess data:', error);
    }
  }

  const columns: GridColDef<(typeof chessData)[number]>[] = [
  {
    field: 'gameType',
    headerName: 'Game Type',
    width: 100,
  },
  {
    field: 'currentRating',
    headerName: 'Current Rating',
    type: 'number',
    width: 120,
  },
  {
    field: 'highestRating',
    headerName: 'Highest Rating',
    type: 'number',
    width: 120,
  },
    {
    field: 'win',
    headerName: 'Wins',
    type: 'number',
    width: 75,
  },
    {
    field: 'loss',
    headerName: 'Losses',
    type: 'number',
    width: 75,
  },
    {
    field: 'draw',
    headerName: 'Draws',
    type: 'number',
    width: 75,
  },
];

  return (
    <Box className="chess-data__container" sx={{width: 'max-content'}}>
      <Typography variant="h3" component="h2" sx={{marginBottom: "1rem"}}>Chess.com Stats</Typography>
      {chessData ? (
        <DataGrid
          rows={chessData}
          columns={columns}
          hideFooterPagination
          hideFooter
        />
      ) : (
        <p>Loading chess data...</p>
      )}
    </Box>
  )
};

export default ChessData;