import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0F172A",      // Deep Architectural Slate (replaces dated navy)
      light: "#1E293B",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#0284C7",      // Crisp Cerulean Accent
      light: "#38BDF8",
    },
    background: {
      default: "#FAFAFA",   // Warm gallery off-white
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A",
      secondary: "#64748B",
    },
    divider: "rgba(15, 23, 42, 0.08)",
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: { fontWeight: 800, letterSpacing: "-0.03em" },
    h2: { fontWeight: 800, letterSpacing: "-0.025em" },
    h3: { fontWeight: 700, letterSpacing: "-0.02em" },
    h4: { fontWeight: 700, letterSpacing: "-0.015em" },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "-0.01em" },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 22px",
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          backgroundColor: "#0F172A",
          "&:hover": { backgroundColor: "#1E293B" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid rgba(15, 23, 42, 0.08)",
          boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.04)",
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            backgroundColor: "#FFFFFF",
            "& fieldset": { borderColor: "rgba(15, 23, 42, 0.14)" },
            "&:hover fieldset": { borderColor: "#0F172A" },
          },
        },
      },
    },
  },
});

export default theme;