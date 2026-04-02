'use client';

import { ReactNode } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor } from '@/components/redux/store';
import NumericalPreloader from '@/components/Preloader/NumericalPreloader';

const PersistWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <PersistGate loading={<NumericalPreloader visible={true} mode="full" />} persistor={persistor}>
      {children}
    </PersistGate>
  );
};

export default PersistWrapper;
