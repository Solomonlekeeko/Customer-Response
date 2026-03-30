import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Space Grotesk', sans-serif`,
    body: `'Public Sans', sans-serif`,
  },
  colors: {
    navy: {
      50: '#EBF1F9',
      100: '#C3D3E8',
      200: '#7A9CC4',
      300: '#4D7EB0',
      400: '#003F7A',
      500: '#002B5C',
      600: '#00224A',
      700: '#001A38',
      800: '#001226',
      900: '#000A14',
    },
    brand: {
      red: '#C8181A',
      redLight: '#FCEAEA',
      gold: '#B8860B',
      goldLight: '#FBF4E0',
      green: '#1A6B44',
      greenLight: '#E2F2EA',
      slate: '#F0F4F9',
      border: '#DDE3EE',
      border2: '#C8D2E4',
      ink: '#0A1628',
      ink2: '#243354',
      ink3: '#5A6E8C',
      ink4: '#A0ADBF',
    },
  },
  styles: {
    global: {
      body: {
        bg: '#F0F4F9',
        color: '#0A1628',
        lineHeight: 1.6,
        WebkitFontSmoothing: 'antialiased',
      },
      '::-webkit-scrollbar': {
        width: '5px',
        height: '5px',
      },
      '::-webkit-scrollbar-thumb': {
        background: '#C8D2E4',
        borderRadius: '3px',
      },
    },
  },
  radii: {
    sm: '8px',
    md: '12px',
    lg: '18px',
  },
});

export default theme;
