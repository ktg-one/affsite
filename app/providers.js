'use client';

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { ThemeContextProvider, useThemeContext } from '../context/theme';
import { CursorContextProvider } from '../context/cursor';
import { MenuContextProvider } from '../context/menu';
import GlobalStyles from '../styles/global';
import darkTheme from '../styles/themes/dark';
import lightTheme from '../styles/themes/light';
import AppBar from '../components/AppBar';
import Cursor from '../components/Cursor';
import Menu from '../components/Menu';

const themes = {
  dark: darkTheme,
  light: lightTheme,
};

const ThemedApp = ({ children }) => {
  const [state] = useThemeContext();
  const currentTheme = themes[state.theme];

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyles />
      <AppBar direction="down" renderAs="header" />
      <Menu />
      {children}
      <Cursor />
    </ThemeProvider>
  );
};

export default function Providers({ children }) {
  return (
    <ThemeContextProvider>
      <MenuContextProvider>
        <CursorContextProvider>
          <ThemedApp>{children}</ThemedApp>
        </CursorContextProvider>
      </MenuContextProvider>
    </ThemeContextProvider>
  );
}
