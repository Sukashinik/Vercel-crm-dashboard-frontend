import { useState, useEffect } from 'react';

// Breakpoint definitions
export const breakpoints = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

// Get current breakpoint
export const getCurrentBreakpoint = (width) => {
  if (width >= breakpoints['2xl']) return '2xl';
  if (width >= breakpoints.xl) return 'xl';
  if (width >= breakpoints.lg) return 'lg';
  if (width >= breakpoints.md) return 'md';
  if (width >= breakpoints.sm) return 'sm';
  return 'xs';
};

// Custom hook for responsive breakpoints
export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState('lg');
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWidth(newWidth);
      setBreakpoint(getCurrentBreakpoint(newWidth));
    };

    // Set initial breakpoint
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    breakpoint,
    width,
    isMobile: breakpoint === 'xs' || breakpoint === 'sm',
    isTablet: breakpoint === 'md',
    isDesktop: breakpoint === 'lg' || breakpoint === 'xl' || breakpoint === '2xl',
    isSmall: breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md',
    isLarge: breakpoint === 'lg' || breakpoint === 'xl' || breakpoint === '2xl'
  };
};

// Responsive grid columns calculator
export const getResponsiveColumns = (breakpoint, maxColumns = 4) => {
  switch (breakpoint) {
    case 'xs':
      return 1;
    case 'sm':
      return Math.min(2, maxColumns);
    case 'md':
      return Math.min(2, maxColumns);
    case 'lg':
    case 'xl':
    case '2xl':
      return maxColumns;
    default:
      return maxColumns;
  }
};

// Responsive spacing calculator
export const getResponsiveSpacing = (breakpoint) => {
  switch (breakpoint) {
    case 'xs':
      return {
        padding: '0.75rem',
        gap: '0.75rem',
        margin: '0.5rem'
      };
    case 'sm':
      return {
        padding: '1rem',
        gap: '1rem',
        margin: '0.75rem'
      };
    case 'md':
      return {
        padding: '1.25rem',
        gap: '1.25rem',
        margin: '1rem'
      };
    default:
      return {
        padding: '1.5rem',
        gap: '1.5rem',
        margin: '1.25rem'
      };
  }
};

// Responsive font sizes
export const getResponsiveFontSize = (breakpoint, size = 'base') => {
  const sizes = {
    xs: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    },
    sm: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    },
    md: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    },
    lg: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem'
    }
  };

  return sizes[breakpoint]?.[size] || sizes.lg[size];
};

// Chart responsive dimensions
export const getChartDimensions = (breakpoint) => {
  switch (breakpoint) {
    case 'xs':
      return {
        height: 200,
        width: '100%',
        margin: { top: 20, right: 20, bottom: 40, left: 40 }
      };
    case 'sm':
      return {
        height: 240,
        width: '100%',
        margin: { top: 20, right: 30, bottom: 40, left: 50 }
      };
    case 'md':
      return {
        height: 280,
        width: '100%',
        margin: { top: 20, right: 30, bottom: 40, left: 60 }
      };
    default:
      return {
        height: 320,
        width: '100%',
        margin: { top: 20, right: 40, bottom: 40, left: 60 }
      };
  }
};

// Responsive card layout
export const getCardLayout = (breakpoint) => {
  switch (breakpoint) {
    case 'xs':
      return {
        padding: '1rem',
        borderRadius: '0.75rem',
        fontSize: '0.875rem'
      };
    case 'sm':
      return {
        padding: '1.25rem',
        borderRadius: '1rem',
        fontSize: '0.875rem'
      };
    default:
      return {
        padding: '1.5rem',
        borderRadius: '1rem',
        fontSize: '1rem'
      };
  }
};

export default {
  breakpoints,
  getCurrentBreakpoint,
  useBreakpoint,
  getResponsiveColumns,
  getResponsiveSpacing,
  getResponsiveFontSize,
  getChartDimensions,
  getCardLayout
};