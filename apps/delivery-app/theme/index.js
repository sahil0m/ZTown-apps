import { extendTheme } from 'native-base';

export const theme = extendTheme({
  colors: {
    primary: {
      50: '#E8F5E9',
      100: '#C8E6C9',
      200: '#A5D6A7',
      300: '#81C784',
      400: '#66BB6A',
      500: '#00C853',
      600: '#43A047',
      700: '#388E3C',
      800: '#2E7D32',
      900: '#1B5E20',
    },
    secondary: {
      50: '#FFF8E1',
      100: '#FFECB3',
      200: '#FFE082',
      300: '#FFD54F',
      400: '#FFCA28',
      500: '#FFC300',
      600: '#FFB300',
      700: '#FFA000',
      800: '#FF8F00',
      900: '#FF6F00',
    },
  },
  config: {
    initialColorMode: 'light',
    useSystemColorMode: true,
  },
  fontConfig: {
    Inter: {
      400: { normal: 'Inter-Regular' },
      500: { normal: 'Inter-Medium' },
      600: { normal: 'Inter-SemiBold' },
      700: { normal: 'Inter-Bold' },
    },
    Poppins: {
      400: { normal: 'Poppins-Regular' },
      500: { normal: 'Poppins-Medium' },
      600: { normal: 'Poppins-SemiBold' },
      700: { normal: 'Poppins-Bold' },
    },
  },
  fonts: {
    heading: 'Poppins',
    body: 'Inter',
    mono: 'Inter',
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'primary',
        _text: {
          fontWeight: '600',
        },
      },
    },
    Input: {
      defaultProps: {
        borderRadius: 'lg',
      },
    },
  },
});

export const lightColors = {
  primary: '#00C853',
  secondary: '#FFC300',
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: '#121212',
  textSecondary: '#666666',
  border: '#E0E0E0',
  error: '#F44336',
  success: '#00C853',
  warning: '#FF9800',
  info: '#2196F3',
  card: '#FFFFFF',
  shadow: 'rgba(0,0,0,0.1)',
};

export const darkColors = {
  primary: '#00C853',
  secondary: '#FFC300',
  background: '#121212',
  surface: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  border: '#333333',
  error: '#EF5350',
  success: '#00C853',
  warning: '#FF9800',
  info: '#2196F3',
  card: '#1E1E1E',
  shadow: 'rgba(0,0,0,0.3)',
};


