import React, { useEffect, useRef, useState } from "react";
import { useButton } from "react-aria";
import styled from "styled-components";
import "twin.macro";
import { useBreakpoints } from "@/hooks/useBreakpoints";
import { useDateRange } from "@/contexts/DateRangeContext";

const DateRangePickerContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-end;
    width: 100%;
  }
`;

const DateInputsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 8px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-end;
    margin-top: 8px;
    margin-left: 0;
  }
`;

const DateInput = styled.input`
  background-color: var(--color-layer-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text-1);
  font-size: 14px;
  padding: 8px 10px;
  width: 140px;
  position: relative;
  transition:
    border-color 0.2s,
    background-color 0.2s;
  height: 36px;
  cursor: pointer;
  z-index: 1;

  @media (max-width: 768px) {
    width: calc(50% - 12px);
    font-size: 12px;
    padding: 6px 8px;
    height: 32px;
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    background-color: rgba(30, 35, 45, 0.8);
  }

  &:hover {
    border-color: var(--color-text-2);
  }

  &::-webkit-calendar-picker-indicator {
    position: absolute;
    right: 8px;
    cursor: pointer;
    filter: invert(0.6);
    width: 20px;
    height: 20px;
    opacity: 1;
  }
`;

const Button = styled.button`
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    transform 0.1s;
  font-weight: 500;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    font-size: 12px;
    padding: 6px 10px;
    height: 32px;
  }
`;

const ApplyButton = styled(Button)`
  background-color: var(--color-accent);
  color: var(--color-text-1);
  border: none;
  min-width: 70px;

  &:hover {
    background-color: var(--color-accent-hover);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    background-color: var(--color-layer-3);
    cursor: not-allowed;
  }
`;

const ClearButton = styled(Button)`
  background-color: transparent;
  color: var(--color-text-2);
  border: 1px solid var(--color-border);
  min-width: 70px;

  &:hover {
    background-color: rgba(30, 35, 45, 0.6);
    border-color: var(--color-text-2);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const ToggleButton = styled(Button)`
  background-color: var(--color-layer-2);
  color: var(--color-text-1);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 10px 16px;
  font-weight: 400;
  border-radius: 6px;
  height: auto;
  letter-spacing: 0.2px;

  &:hover {
    background-color: rgba(30, 35, 45, 0.6);
    border-color: var(--color-text-2);
  }

  &:active {
    transform: scale(0.98);
  }
`;

interface DateRangePickerProps {
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  className,
}) => {
  const { isMobile } = useBreakpoints();
  const {
    startDate,
    endDate,
    isCustomDateRange,
    setDateRange,
    clearDateRange,
  } = useDateRange();
  const [localStartDate, setLocalStartDate] = useState<string>("");
  const [localEndDate, setLocalEndDate] = useState<string>("");
  const [isExpanded, setIsExpanded] = useState<boolean>(
    !isMobile || isCustomDateRange
  );

  // Minimum allowed date: November 19, 2024
  const MIN_START_DATE = "2024-11-19";

  const applyButtonRef = useRef<HTMLButtonElement>(null);
  const clearButtonRef = useRef<HTMLButtonElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Expand the date picker if a custom range is active
  useEffect(() => {
    if (isCustomDateRange) {
      setIsExpanded(true);
    }
  }, [isCustomDateRange]);

  // Sync local state with context state
  useEffect(() => {
    if (startDate) {
      setLocalStartDate(startDate.toISOString().split("T")[0] as string);
    }
    if (endDate) {
      setLocalEndDate(endDate.toISOString().split("T")[0] as string);
    }
  }, [startDate, endDate]);

  const isApplyDisabled =
    !localStartDate ||
    !localEndDate ||
    new Date(localStartDate) > new Date(localEndDate) ||
    new Date(localStartDate) < new Date(MIN_START_DATE);

  const { buttonProps: applyButtonProps } = useButton(
    {
      onPress: () => {
        if (localStartDate && localEndDate) {
          setDateRange(new Date(localStartDate), new Date(localEndDate));
        }
      },
      isDisabled: isApplyDisabled,
    },
    applyButtonRef
  );

  const { buttonProps: clearButtonProps } = useButton(
    {
      onPress: () => {
        setLocalStartDate("");
        setLocalEndDate("");
        clearDateRange();
      },
    },
    clearButtonRef
  );

  const { buttonProps: toggleButtonProps } = useButton(
    {
      onPress: () => {
        setIsExpanded(!isExpanded);
      },
    },
    toggleButtonRef
  );

  return (
    <DateRangePickerContainer className={className}>
      {isMobile && !isExpanded ? (
        <ToggleButton
          {...toggleButtonProps}
          ref={toggleButtonRef}
          tw="text-center"
        >
          Custom Date Range
        </ToggleButton>
      ) : (
        <>
          <DateInputsContainer>
            <DateInput
              type="date"
              value={localStartDate}
              onChange={(e) => setLocalStartDate(e.target.value)}
              onClick={(e) => e.currentTarget.showPicker()}
              aria-label="Start date"
              min={MIN_START_DATE}
              max={localEndDate || undefined}
              placeholder="dd/mm/yyyy"
            />
            <span tw="text-color-text-2">{isMobile ? "-" : "to"}</span>
            <DateInput
              type="date"
              value={localEndDate}
              onChange={(e) => setLocalEndDate(e.target.value)}
              onClick={(e) => e.currentTarget.showPicker()}
              aria-label="End date"
              min={localStartDate || MIN_START_DATE}
              placeholder="dd/mm/yyyy"
            />
          </DateInputsContainer>

          <ButtonsContainer>
            {isMobile && (
              <ClearButton onClick={() => setIsExpanded(false)} tw="mr-auto">
                Hide
              </ClearButton>
            )}
            <ApplyButton
              {...applyButtonProps}
              ref={applyButtonRef}
              disabled={isApplyDisabled}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!isApplyDisabled && localStartDate && localEndDate) {
                  setDateRange(
                    new Date(localStartDate),
                    new Date(localEndDate)
                  );
                }
              }}
            >
              Apply
            </ApplyButton>
            <ClearButton
              {...clearButtonProps}
              ref={clearButtonRef}
              onClick={() => {
                setLocalStartDate("");
                setLocalEndDate("");
                clearDateRange();
              }}
            >
              Clear
            </ClearButton>
          </ButtonsContainer>
        </>
      )}
    </DateRangePickerContainer>
  );
};
