import React from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import WebWeatherApp from './web-page';

export default function WebApp() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <WebWeatherApp />
    </ThemeProvider>
  );
}
