"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

interface PreloaderContextType {
    isExiting: boolean;
    navigateWithTransition: (href: string) => void;
    setExitComplete: () => void;
    clearTransition: () => void;
}

const PreloaderContext = createContext<PreloaderContextType | undefined>(undefined);

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
    const [isExiting, setIsExiting] = useState(false);
    const [exitHref, setExitHref] = useState<string | null>(null);
    const router = useRouter();

    const navigateWithTransition = useCallback((href: string) => {
        if (isExiting) return; // Prevent double-triggers
        setExitHref(href);
        setIsExiting(true);
    }, [isExiting]);

    const setExitComplete = useCallback(() => {
        if (exitHref) {
            router.push(exitHref);
            setExitHref(null);
            // Keep isExiting true until clearTransition is called
        }
    }, [exitHref, router]);

    const clearTransition = useCallback(() => {
        setIsExiting(false);
        setExitHref(null);
    }, []);

    return (
        <PreloaderContext.Provider
            value={{
                isExiting,
                navigateWithTransition,
                setExitComplete,
                clearTransition,
            }}
        >
            {children}
        </PreloaderContext.Provider>
    );
}

export function usePreloader() {
    const context = useContext(PreloaderContext);
    if (context === undefined) {
        throw new Error("usePreloader must be used within a PreloaderProvider");
    }
    return context;
}
