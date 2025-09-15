import React from 'react';

const Slide = ({ slide }) => {
    return (
        <div className="slide active">
            <h2>{slide.title}</h2>
            <p>{slide.content}</p>
            {slide.points && (
                <ul>
                    {slide.points.map((point, index) => (
                        <li key={index}>{point}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Slide;
