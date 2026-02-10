import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: [
      "Montserrat",
      "Helvetica",
      "Roboto",
      "Arial",
      "sans-serif",
    ].join(",")
  },
});

export default theme;
