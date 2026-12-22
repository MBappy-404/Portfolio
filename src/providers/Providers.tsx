'use client';

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store, persistor } from "@/components/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { Toaster } from "sonner";
import { PreloaderProvider } from "@/components/Preloader/PreloaderContext";

export const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <PreloaderProvider>
        <PersistGate
          loading={<div className="fixed inset-0 z-[200000] bg-black" />}
          persistor={persistor}
        >
          <>
            {children}
            <Toaster
              position="top-center"
              duration={2000}
              richColors
            />
          </>
        </PersistGate>
      </PreloaderProvider>
    </Provider>
  );
};
