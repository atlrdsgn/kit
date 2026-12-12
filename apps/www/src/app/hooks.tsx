'use client';

import React from 'react';
import { useFontsLoaded } from '@/hooks/use-fonts-loaded';

export const AppHooks: React.FC = () => {
  useFontsLoaded();
  return null;
};
