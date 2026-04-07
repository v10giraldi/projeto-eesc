import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  colors: {
    brand: {
      50: '#e6f7ff',
      100: '#bae0ff',
      200: '#91caff',
      300: '#69b1ff',
      400: '#409aff',
      500: '#1677ff',
      600: '#0958d9',
      700: '#003a8c',
      800: '#002766',
      900: '#001529',
    },
    gamify: {
      xp: '#f6ad55',
      level: '#9f7aea',
      badge: '#48bb78',
      unlock: '#4299e1',
      progress: '#38b2ac',
    }
  },
  fonts: {
    heading: `
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Helvetica,
      Arial,
      sans-serif
    `,
    body: `
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Helvetica,
      Arial,
      sans-serif
    `,
  },
  styles: {
    global: {
      body: {
        bg: 'gray.50',
        color: 'gray.800',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'semibold',
        borderRadius: 'lg',
      },
      defaultProps: {
        colorScheme: 'brand',
      },
    },
    Card: {
      baseStyle: {
        borderRadius: 'xl',
        boxShadow: 'lg',
      },
    },
  },
});

export default theme;
