import React from "react";
interface CalendarProps {
    value?: Date;
    onChange?: (date: Date) => void;
}
export declare const Calendar: React.FC<CalendarProps>;
export {};
