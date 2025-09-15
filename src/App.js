import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import presentationData from './presentationData';
import Slide from './components/Slide';
import './App.css';

function App() {
    return (
        <div className="app-layout">
            <Header />
            <main className="main-content">
                <div className="presentation-container">
                    {presentationData.map((slide, index) => (
                        <Slide key={index} slide={slide} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;