"use client"
import React, { useEffect, useState, useRef } from 'react';


const ProgressBar = ({ size, progress, strokeWidth, circleOneStroke, circleTwoStroke }) => {
    const [offset, setOffset] = useState(0);
    const circleRef = useRef(null);


    const center = size / 2;
    const radius = size / 2 - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        const progressOffset = ((100 - progress) / 100) * circumference;
        setOffset(progressOffset);
        if (circleRef.current) {
            circleRef.current.style.transition = 'stroke-dashoffset 850ms ease-in-out';
        }
    }, [circumference, progress]);

    return (
        <>
            <svg className="svg" width={size} height={size}>
                <circle
                    className="svg-circle-bg"
                    stroke={circleOneStroke}
                    cx={center}
                    cy={center}
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <circle
                    className="svg-circle"
                    ref={circleRef}
                    stroke={circleTwoStroke}
                    cx={center}
                    cy={center}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} 
                />
               
            </svg>
        </>
    );
};

export default ProgressBar;
