import { createTheme, responsiveFontSizes } from "@mui/material";
import { grey, indigo, teal, blueGrey } from "@mui/material/colors";

const theme = responsiveFontSizes(createTheme({
  colorSchemes: {
    dark: {
      palette: {
        mode: "dark",
        primary: {
          main: indigo[300],  // brighter for dark mode
          light: indigo[200],
          dark: indigo[500],
        },
        secondary: {
          main: teal[300],
          light: teal[200],
          dark: teal[500],
        },
        background: {
          default: blueGrey[900],  // deep slate/navy feel
          paper: blueGrey[800],
        },
        text: {
          primary: "#F1F5F9",      // keep custom for better contrast
          secondary: blueGrey[200],
        },
      },
    },
    light: {
      palette: {
        mode: "light",
        primary: {
          main: indigo[600],
          light: indigo[400],
          dark: indigo[800],
        },
        secondary: {
          main: teal[500],
          light: teal[300],
          dark: teal[700],
        },
        background: {
          default: grey[50],   // #F9FAFB equivalent
          paper: '#ffffff',     // white
        },
        text: {
          primary: grey[900],
          secondary: grey[700],
        },
      },
    },
  },
}));

export default theme;