import React, { useState } from "react";
import { Button } from "react-bootstrap";

function Doubler({ double }: { double: () => void }): React.JSX.Element {
    return <Button onClick={double}>Double</Button>;
}

function Halver({ halve }: { halve: () => void }): React.JSX.Element {
    return <Button onClick={halve}>Halve</Button>;
}

export function DoubleHalf(): React.JSX.Element {
    const [dhValue, setDhValue] = useState<number>(10);

    function doubleValue(): void {
        setDhValue(2 * dhValue);
    }

    function halveValue(): void {
        setDhValue(0.5 * dhValue);
    }

    return (
        <div>
            <h3>Double Half</h3>
            <div>
                The current value is: <span>{dhValue}</span>
            </div>
            <Doubler double={doubleValue}></Doubler>
            <Halver halve={halveValue}></Halver>
        </div>
    );
}
