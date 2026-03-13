import { Box, Stack, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import Page from "../Page";

const GolfPage = () => {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    async function loadScores() {
      const res = await fetch("https://golf-graphql.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: `
            query {
              scores {
                id
                courseName
                score
                courseRating
                courseSlope
                playedAt
              }
            }
          `,
        }),
      });

      const json = await res.json();
      setScores(json.data.scores);
    }

    loadScores();
  }, []);

  

  const columns: GridColDef<(typeof scores)[number]>[] = [
  {
    field: 'courseName',
    headerName: 'Course Name',
    type: 'string',
    width: 200,
  },
  {
    field: 'score',
    headerName: 'Score',
    type: 'number',
    width: 120,
  },
    {
    field: 'courseRating',
    headerName: 'Course Rating',
    type: 'number',
    width: 100,
  },
    {
    field: 'courseSlope',
    headerName: 'Course Slope',
    type: 'number',
    width: 100,
  },
  {
    field: 'playedAt',
    headerName: 'Played At',
    type: 'date',
    width: 150,
    valueGetter: (value) => value ? new Date(value) : null,
  }
];

  return (
    <Page>
      <Stack className="golf-page__container" flexDirection="row" alignItems="center" justifyContent="center" gap=".25rem" margin="1rem 0" >
        <Stack gap="1rem" alignSelf="flex-start">
          <Box className="golf-page__container" sx={{width: 'max-content'}}>
            <Typography variant="h3" component="h2" sx={{marginBottom: "1rem"}}>Latest Golf Scores</Typography>
            {scores ? (
              <DataGrid
                rows={scores}
                columns={columns}
                hideFooterPagination
                hideFooter
              />
            ) : (
              <p>Loading golf scores...</p>
            )}
          </Box>
        </Stack>
      </Stack>
    </Page>
  )
};

export default GolfPage;