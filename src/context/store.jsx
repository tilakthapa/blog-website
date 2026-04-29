import React, { useState, useContext, createContext, useMemo } from 'react';

const Store = createContext();

export const ContextProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [totalPage, setTotalPage] = useState(1);

    const value = useMemo(
        () => ({
            loading,
            setLoading,
            totalPage,
            setTotalPage,
        }),
        [loading, totalPage]
    );

    return <Store.Provider value={value}>{children}</Store.Provider>;
};

export const useMyContext = () => {
    const context = useContext(Store);
    if (!context) {
        throw new Error('useMyContext must be used within a ContextProvider');
    }
    return context;
};
