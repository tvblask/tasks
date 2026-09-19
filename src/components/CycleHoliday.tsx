import React, { useState } from "react";
import { Button } from "react-bootstrap";

type Holiday = "🍀" | "🎆" | "🎃" | "🦃" | "🎅";

const CHRONOLOGICAL: Record<Holiday, Holiday> = {
    "🍀": "🎆",
    "🎆": "🎃",
    "🎃": "🦃",
    "🦃": "🎅",
    "🎅": "🍀",
};

const ALPHABETICAL: Record<Holiday, Holiday> = {
    "🎅": "🎆",
    "🎆": "🎃",
    "🎃": "🍀",
    "🍀": "🦃",
    "🦃": "🎅",
};

export function CycleHoliday(): React.JSX.Element {
    const [holiday, setHoliday] = useState<Holiday>("🍀");

    function nextChronological(): void {
        const holidayTime = CHRONOLOGICAL[holiday];
        setHoliday(holidayTime);
    }

    function nextAlphabetical(): void {
        const holidayAlpha = ALPHABETICAL[holiday];
        setHoliday(holidayAlpha);
    }

    return (
        <div>
            <span>Holiday: {holiday}</span>
            <div>
                <Button onClick={nextAlphabetical}>Advance by Alphabet</Button>
                <Button onClick={nextChronological}>Advance by Year</Button>
            </div>
        </div>
    );
}
