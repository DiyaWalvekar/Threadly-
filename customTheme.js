import { createMuiTheme } from '@material-ui/core/styles';

const customTheme = (darkMode) =>
  createMuiTheme({
    palette: {
      type: darkMode ? 'dark' : 'light',
      primary: {
        main: darkMode ? '#5C6BC0' : '#3F51B5',  // Indigo: darker if darkMode, lighter otherwise
      },
      secondary: {
        main: darkMode ? '#7986CB' : '#5C6BC0',  // Complementary indigo shade
      },
    },
    overrides: {
      MuiTypography: {
        root: {
          wordBreak: 'break-word',
        },
      },
    },
  });

export default customTheme;
