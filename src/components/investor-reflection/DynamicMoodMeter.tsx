import React, { useRef, useEffect, useState } from 'react';
import { Card } from 'react-bootstrap';

export interface DynamicOptionDetails {
  emoji: string;
  label: string;
  color: string;
  bgColor: string;
  sentiment: string;
  marketState: string;
}

interface DynamicMoodMeterProps {
  options: DynamicOptionDetails[]; 
  value: number;
  onValueChange: (index: number) => void;
}

const DynamicMoodMeter: React.FC<DynamicMoodMeterProps> = ({
  options,
  value,
  onValueChange,
}) => {
  // Internal state to ensure proper handling of zero values
  const [internalValue, setInternalValue] = useState(value);
  const sliderRef = useRef<HTMLInputElement>(null);
  
  const currentMood = options[internalValue] || options[0];
  
  // Sync with parent value changes
  useEffect(() => {
    setInternalValue(value);
  }, [value]);
  
  // Ensure DOM element reflects correct value
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.value = internalValue.toString();
    }
  }, [internalValue]);
  
  // Handle value changes with proper numeric conversion
  const handleValueChange = (newValue: number) => {
    const numericValue = Number(newValue);
    setInternalValue(numericValue);
    onValueChange(numericValue);
  };
  
  const getAnimationSpeed = (): string => {
    const distance = Math.abs(internalValue - 3);
    if (distance >= 2) return 'animation-speed-fast';
    if (distance === 1) return 'animation-speed-medium';
    return 'animation-speed-slow';
  };

  return (
    <Card className="mood-meter-card border-0">
      <div className="mood-meter-container">        
        <div className={`mood-background ${currentMood.bgColor} ${getAnimationSpeed()}`}>
          <div className="wave-container">
            <div className={`wave ${currentMood.color}`} />
            <div className={`wave reverse ${currentMood.color}`} />
          </div>
          
          <div className="content-container">
            <div className={`emoji-container ${getAnimationSpeed()}`}>
              <div className="emoji">{currentMood.emoji}</div>
              <div className="label">{currentMood.label}</div>
            </div>

            <div className={`divider ${getAnimationSpeed()}`} />

            <div className={`market-info ${getAnimationSpeed()}`}>
              <div className="market-state">{currentMood.sentiment}</div>
              <div className="sentiment">{currentMood.marketState}</div>
            </div>
          </div>
        </div>

        <div className="controls mt-4">
          <div className="emoji-buttons mb-3">
            {options.map((mood, index) => (
              <div
                key={index}
                onClick={() => handleValueChange(index)}
                className={`emoji-button ${internalValue === index ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                {mood.emoji}
              </div>
            ))}
          </div>

          <input
            ref={sliderRef}
            type="range"
            min="0"
            max={options.length - 1}
            step="1"
            value={internalValue}
            onChange={(e) => handleValueChange(Number(e.target.value))}
            className="mood-slider"
            style={{
              width: '100%',
              cursor: 'pointer',
              margin: '0',
              padding: '0'
            }}
          />
        </div>
      </div>
    </Card>
  );
};

export default DynamicMoodMeter;