// NavigationContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavigationContextType {
    goBack: () => void;
    previousPath: string | null;
    currentPath: string;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

interface NavigationProviderProps {
    children: React.ReactNode;
}

export const NavigationProvider: React.FC<NavigationProviderProps> = ({ children }) => {
    const [previousPath, setPreviousPath] = useState<string | null>(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        setPreviousPath(prev => {
            // Don't update if it's the same path
            if (prev === location.pathname) {
                return prev;
            }
            return prev === null ? null : location.pathname;
        });

        // If this is the first navigation, set it as previous
        if (previousPath === null) {
            setPreviousPath(location.pathname);
        }
    }, [location,previousPath]);

    const goBack = () => {
        if (previousPath) {
            navigate(previousPath);
        }
    };

    const value = {
        goBack,
        previousPath,
        currentPath: location.pathname
    };

    return (
        <NavigationContext.Provider value={value}>
            {children}
        </NavigationContext.Provider>
    );
};

// Custom hook to use the navigation context
export const useNavigation = (): NavigationContextType => {
    const context = useContext(NavigationContext);
    if (context === undefined) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
};
