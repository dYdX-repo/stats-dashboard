import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

interface DateRangeContextType {
  startDate: Date | undefined;
  endDate: Date | undefined;
  isCustomDateRange: boolean;
  setDateRange: (startDate: Date, endDate: Date) => void;
  clearDateRange: () => void;
}

const DateRangeContext = createContext<DateRangeContextType | undefined>(
  undefined
);

interface DateRangeProviderProps {
  children: ReactNode;
}

export const DateRangeProvider: React.FC<DateRangeProviderProps> = ({
  children,
}) => {
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [isCustomDateRange, setIsCustomDateRange] = useState(false);

  const setDateRange = useCallback((start: Date, end: Date) => {
    // Set hours to 0 for start date and 23:59:59 for end date to get full day coverage in UTC
    const startDate = new Date(start);
    startDate.setUTCHours(0, 0, 0, 0);

    const endDate = new Date(end);
    endDate.setUTCHours(23, 59, 59, 999);

    setStartDate(startDate);
    setEndDate(endDate);
    setIsCustomDateRange(true);
  }, []);

  const clearDateRange = useCallback(() => {
    setStartDate(undefined);
    setEndDate(undefined);
    setIsCustomDateRange(false);
  }, []);

  return (
    <DateRangeContext.Provider
      value={{
        startDate,
        endDate,
        isCustomDateRange,
        setDateRange,
        clearDateRange,
      }}
    >
      {children}
    </DateRangeContext.Provider>
  );
};

export const useDateRange = () => {
  const context = useContext(DateRangeContext);
  if (context === undefined) {
    throw new Error("useDateRange must be used within a DateRangeProvider");
  }
  return context;
};
