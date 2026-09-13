import React, { useState } from "react";
import { Button } from "react-bootstrap";

export function StartAttempt(): React.JSX.Element {
    const [attempts, setAttempts] = useState<number>(4);
    const [inProgress, setinProgress] = useState<boolean>(false);

    function startQuiz(): void {
        setinProgress(true);
        setAttempts(attempts - 1);
    }

    function stopQuiz(): void {
        setinProgress(false);
    }

    function addAttempt(): void {
        setAttempts(attempts + 1);
    }

    return (
        <div>
            <div>
                <Button
                    onClick={startQuiz}
                    disabled={inProgress || attempts === 0}
                >
                    Start Quiz
                </Button>
                <Button onClick={stopQuiz} disabled={!inProgress}>
                    Stop Quiz
                </Button>
                <Button onClick={addAttempt} disabled={inProgress}>
                    Mulligan
                </Button>
            </div>
            <div>Attempts: {attempts}</div>
        </div>
    );
}
