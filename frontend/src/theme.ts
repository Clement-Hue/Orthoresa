import { createTheme } from '@mui/material';
import { Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
    interface Components {
        Footer: {
            height: number | string
        }
    }
    interface ComponentsOptions {
        Footer?: {
            height: number | string
        }
    }
    interface Palette {
        events : {
            abs: string
            rdv: string
            confirmedRdv: string
        }
    }
    interface PaletteOptions {
        events? : {
            abs: string
            rdv: string
            confirmedRdv: string
        }
    }
}
declare module '@mui/styles/defaultTheme' {
    interface DefaultTheme extends Theme {}
}

const theme = createTheme({
    components: {
        Footer: {
            height: 20,
        },
    },
    palette: {
        primary: {
            main: '#ff7f50',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#984141',
        },
        events: {
            abs: '#9df0c7',
            rdv: '#2737d6',
            confirmedRdv: '#7fdae6',
        },
    },
});

export default theme;
