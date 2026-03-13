import { Stack, Typography } from "@mui/material";
import ChessData from "../ChessData";
import ChessPuzzle from "../ChessPuzzle";
import Page from "../Page";

const ChessPage = () => {
  return (
    <Page>
      <Stack className="chess-page__container" flexDirection="row" alignItems="center" justifyContent="center" gap=".25rem" margin="1rem 0" >
        <Stack gap="1rem" alignSelf="flex-start">
          <ChessData />
        </Stack>
        <Stack rowGap="2rem" padding={0} marginLeft="1rem">
          <Typography variant="h4" component="p" fontStyle="italic">"It's not 64 squares. It's a battlefield. There's no luck, there's no dice. It's just you and your opponent." - Daniel Naroditsky</Typography>
          <Typography variant="h4" component="p" fontStyle="italic">Chess is a game that means a lot to me. I started playing in the pandemic not knowing what effect it was going to have on my life. It's endless complexity and beauty never fails to motivate me to keep playing and learning. Please enjoy my favorite game below!</Typography>
          <ChessPuzzle />
        </Stack>
      </Stack>
    </Page>
  )
};

export default ChessPage;