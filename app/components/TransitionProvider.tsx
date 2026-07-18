// components/TransitionProvider.tsx
"use client";

import { createContext, useContext, useState } from "react";

const TransitionContext = createContext({
    isTransitionComplete: false,
    setTransitionComplete: (_isComplete: boolean) => { void _isComplete; },
});

export const useTransitionContext = () => useContext(TransitionContext);

export default function TransitionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isTransitionComplete, setTransitionComplete] = useState(false);

    const value = {
        isTransitionComplete,
        setTransitionComplete,
    };

    return (
        <TransitionContext.Provider value={value}>
            {children}
        </TransitionContext.Provider>
    );
}