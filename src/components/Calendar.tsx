import React, { useState } from "react";

interface CalendarProps {
    value?: Date;
    onChange?: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ value, onChange }) => {
    const [current, setCurrent] = useState(value || new Date());

    const daysInMonth = new Date(
        current.getFullYear(),
        current.getMonth() + 1,
        0
    ).getDate();

    return (
        <div>
            <h3>
                {current.toLocaleString("default", { month: "long" })}{" "}
                {current.getFullYear()}
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
                {[...Array(daysInMonth)].map((_, i) => {
                    const date = new Date(
                        current.getFullYear(),
                        current.getMonth(),
                        i + 1
                    );

                    return (
                        <button
                            key={i}
                            onClick={() => onChange?.(date)}
                        >
                            {i + 1}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};