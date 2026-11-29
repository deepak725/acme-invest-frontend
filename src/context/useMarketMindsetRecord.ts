import { useContext } from 'react';
import { MarketMindsetRecordContext, MarketMindsetContextType } from './marketMindSetRecordContext';

export const useMarketMindsetRecord = (): MarketMindsetContextType => {
    const context = useContext(MarketMindsetRecordContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};
