import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#2563eb",
        },
        secondary: {
            main: "#7c3aed",
        },
        error: {
            main: "#ef4444",
        },
    },

    shape: {
        borderRadius: 12,
    },

    typography: {
        fontFamily:
            "'Inter', sans-serif",
    },
});

export default theme;