import React from 'react';
import Artist from './Artist';
import Song from './Song';
import Album from './Album';
import './App.css'; // Import the CSS file

const App = () => {
    return (
        <div>
            <h1>Music App</h1>
            {/* Wrap each component in a div with the "section" class */}
            <div className="section">
                <Artist />
            </div>
            <div className="section">
                <Song />
            </div>
            <div className="section">
                <Album />
            </div>
        </div>
    );
};

export default App;