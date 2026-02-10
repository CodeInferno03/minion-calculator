import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    background: {
      default: "#0b1220", // very dark blue-navy
      paper: "#111a2e", // elevated panels
    },

    primary: {
      main: "#4fd1c5", // aquamarine
      light: "#81e6d9",
      dark: "#2cb1a6",
    },

    secondary: {
      main: "#7aa2f7", // muted blue for secondary actions
    },

    error: {
      main: "#f87171",
    },

    text: {
      primary: "#e5e7eb",
      secondary: "#9aa4b2",
    },

    divider: "rgba(255,255,255,0.08)",
  },

  shape: {
    borderRadius: 10,
  },

  typography: {
    fontFamily: [
      "Inter",
      "Montserrat",
      "Roboto",
      "Helvetica",
      "Arial",
      "sans-serif",
    ].join(","),
    h6: {
      fontWeight: 600,
      letterSpacing: 0.2,
    },
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "linear-gradient(180deg, #111a2e 0%, #0b1220 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "none",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid rgba(255,255,255,0.06)",
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          color: "#e5e7eb",
        },
        head: {
          color: "#9aa4b2",
          fontWeight: 600,
          backgroundColor: "rgba(255,255,255,0.02)",
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "#9aa4b2",
          "&:hover": {
            backgroundColor: "rgba(79, 209, 197, 0.12)",
          },
        },
      },
    },

    MuiInputBase: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255,255,255,0.06)",
          borderRadius: 999,
        },
        input: {
          color: "#e5e7eb",
        },
      },
    },

    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundColor: "#111a2e",
          backdropFilter: "blur(10px)",
        },
      },
    },

    MuiBadge: {
      styleOverrides: {
        badge: {
          backgroundColor: "#f87171",
          color: "#fff",
        },
      },
    },
  },
});

export default theme;
