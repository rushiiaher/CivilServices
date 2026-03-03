"use client";
import React, { useState, useEffect } from 'react';

const Counter = ({ target, label, suffix = '+' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        const duration = 2000;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / duration;

            if (progress < 1) {
                setCount(Math.floor(target * progress));
                requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        requestAnimationFrame(animate);
    }, [target]);

    return (
        <div className="hero-stat-card">
            <h3>{count.toLocaleString()}{suffix}</h3>
            <p>{label}</p>
        </div>
    );
};

export default Counter;
