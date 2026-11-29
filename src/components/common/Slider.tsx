import React from 'react';
import { Form } from 'react-bootstrap';

interface SliderProps {
  options: string[]; // Array of labels for each slider point
  value: number; // Current slider value (index)
  onValueChange: (index: number) => void; // Callback function to notify parent of the selected index
  shouldChangeColor?: boolean; // Optional flag for color-changing behavior
}

const Slider: React.FC<SliderProps> = ({ options, value, onValueChange}) => {
  return (
    <div className="slider-container">
      <Form.Range
        min={0}
        max={options.length - 1}
        step={1}
        value={value}
        onChange={(e) => onValueChange(Number(e.target.value))}
      />
      <div className="d-flex justify-content-between">
        {options.map((option, index) => (
          <span key={index}>{option}</span>
        ))}
      </div>
    </div>
  );
};

export default Slider;
