import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { Button } from "react-bootstrap";

export function GiveAttempts(): React.JSX.Element {
    const [attemptsLeft, setAttemptsLeft] = useState<number>(3);
    const [attemptsRequested, setAttemptsRequested] = useState<string>("");

    function useAttempt(): void {
        setAttemptsLeft(attemptsLeft - 1);
    }

    function gainAttempts(): void {
        const requested: number = parseInt(attemptsRequested);
        if (!isNaN(requested)) {
            setAttemptsLeft(attemptsLeft + requested);
        }
    }

    return (
        <div>
            <h3>Give Attempts</h3>

            <div>Attempts Left: {attemptsLeft}</div>

            <Form.Group controlId="quizSimulator">
                <Form.Label>Attempts Requested:</Form.Label>
                <Form.Control
                    type="number"
                    value={attemptsRequested}
                    onChange={(event) => {
                        setAttemptsRequested(event.target.value);
                    }}
                />
            </Form.Group>

            <Button onClick={useAttempt} disabled={attemptsLeft === 0}>
                use
            </Button>

            <Button onClick={gainAttempts}>gain</Button>
        </div>
    );
}
