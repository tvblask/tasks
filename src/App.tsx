import React from "react";
import "./App.css";
import headshot from "./headshot.jpg";
import { Button, Container, Row, Col } from "react-bootstrap";

function App(): React.JSX.Element {
    return (
        <div className="App">
            <Container>
                <Row>
                    <Col>
                        <header className="App-header">
                            Tyler Blask - UD CISC275 with React Hooks and
                            TypeScript - Hello World
                        </header>
                        <h1>Welcome to my website!</h1>
                        <p>Things I like:</p>
                        <ul>
                            <li>Golf</li>
                            <li>Taco Bell</li>
                            <li>My dog Wally</li>
                        </ul>
                        <p>
                            Edit <code>src/App.tsx</code> and save. This page
                            will automatically reload.
                        </p>
                        <div>
                            <Button
                                onClick={() => {
                                    console.log("Hello World!");
                                }}
                            >
                                Log Hello World
                            </Button>
                        </div>
                        <div
                            style={{
                                width: 300,
                                height: 150,
                                backgroundColor: "red",
                            }}
                        ></div>
                    </Col>
                    <Col>
                        <img src={headshot} alt="A picture of me!" />
                        <div
                            style={{
                                width: 300,
                                height: 150,
                                backgroundColor: "red",
                            }}
                        ></div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default App;
