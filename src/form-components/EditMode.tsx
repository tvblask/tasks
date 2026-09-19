import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [editMode, setEditMode] = useState<boolean>(false);
    const [username, setUsername] = useState<string>("Your Name");
    const [isStudent, setIsStudent] = useState<boolean>(true);

    return (
        <div>
            <h3>Edit Mode</h3>

            <Form.Check
                id="edit-mode"
                type="switch"
                label="Edit Mode"
                checked={editMode}
                onChange={(event) => {
                    setEditMode(event.target.checked);
                }}
            />

            {editMode ?
                <div>
                    <Form.Group>
                        <Form.Label>Name:</Form.Label>
                        <Form.Control
                            type="text"
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value);
                            }}
                        />
                    </Form.Group>
                    <Form.Check
                        id="student-checkbox"
                        type="checkbox"
                        label="student"
                        checked={isStudent}
                        onChange={(event) => {
                            setIsStudent(event.target.checked);
                        }}
                    />
                </div>
            :   <div>
                    {username} is {isStudent ? "" : "not "}a student
                </div>
            }
        </div>
    );
}
