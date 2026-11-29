import { createContext, useState, ReactNode, FC } from 'react';

interface MarketMindset {
    id: string;
    status: 'CREATED' | 'MODIFIED' | 'DONE' | 'NOT_ALLOWED',
    message:string,
    nextReflectionDate:string,
}

export interface MarketMindsetContextType {
    marketMindset: MarketMindset;
    updateMarketMindsetRecord: (marketMindset: Partial<MarketMindset>) => void;
}

export const MarketMindsetRecordContext = createContext<MarketMindsetContextType | undefined>(undefined);

export const MarketMindsetProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [marketMindset, setMarketMindset] = useState<MarketMindset>({
        id: '',
        status: 'CREATED',
        message:'',
        nextReflectionDate:''
    });

    const updateMarketMindsetRecord = (newMarketMindsetData: Partial<MarketMindset>) => {
        setMarketMindset((prevUser) => ({
            ...prevUser,
            ...newMarketMindsetData
        }));
    };

    return (
        <MarketMindsetRecordContext.Provider value={{ marketMindset, updateMarketMindsetRecord }}>
            {children}
        </MarketMindsetRecordContext.Provider>
    );
};