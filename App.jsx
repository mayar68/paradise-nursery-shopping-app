import React, { useState } from 'react';
import AboutUs from './AboutUs';
import './App.css';

function App() {
    const [started, setStarted] = useState(false);

    return (
        <div>
            {!started ? (
                <div className="landing-page">
                    <h1>Paradise Nursery</h1>
                    <p>Where Green Meets Serenity</p>
                    <AboutUs />
                    <button onClick={() => setStarted(true)}>
                        Get Started
                    </button>
                </div>
            ) : (
                <div>
                    <h1>Paradise Nursery Products</h1>
                    <p>Explore our beautiful plants.</p>
                </div>
            )}
        </div>
    );
}

export default App;
