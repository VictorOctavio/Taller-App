'use client'

import { Provider } from 'react-redux';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { withTranslation } from 'react-i18next';
import { store } from '../toolkit/store';
import '../i18n'; // Initialize i18n

const ThemeManager = ({ children }: { children: React.ReactNode }) => {
  const SelectThemeLayout = createSelector(
    (state: any) => state.Theme,
    (state) => state.layoutTheme
  );
  
  const themeLayout = useSelector(SelectThemeLayout);
  
  const className = 'layout-3';
  const className2 = 'layout-extended';
  const className3 = 'layout-moduler';

  useEffect(() => {
    // Remove all theme classes first
    document.body.classList.remove(className, className2, className3);
    
    // Add the appropriate class based on theme
    if (themeLayout === 'vertical-tab') {
      document.body.classList.add(className);
    }
    
    if (themeLayout === 'extended') {
      document.body.classList.add(className2);
    }
    
    if (themeLayout === 'moduler') {
      document.body.classList.add(className3);
    }
  }, [themeLayout]);

  return <>{children}</>;
};

const ThemeManagerWithTranslation = withTranslation()(ThemeManager);

interface AppProviderProps {
  children: React.ReactNode;
}

const AppProvider = ({ children }: AppProviderProps) => {
  return (
    <Provider store={store}>
      <ThemeManagerWithTranslation>
        {children}
      </ThemeManagerWithTranslation>
    </Provider>
  );
};

export default AppProvider; 