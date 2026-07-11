import { useRef, useState } from 'react';

/**
 * Usestatewithreset Exercise
 *
 * TODO: Describe the objective of this exercise
 */

// Custom Hooks
// ---------------------

// Add your custom hooks here

// Component
// ---------------------

const Usestatewithreset = () => {
  const [value, setValue, resetValue] = useStateWithReset(10);

  return (
    <div>
      <div>Value: {value}</div>
      <input onChange={(e) => setValue(e.target.value)} />
      <button onClick={resetValue}>reset</button>
    </div>
  );
};

function useStateWithReset(initialValue: number) {
  const initialValueRef = useRef(initialValue);
  const [value, setValue] = useState(initialValue);
  const resetValue = function () {
    setValue(initialValueRef.current);
  };

  return [value, setValue, resetValue];
}

export default Usestatewithreset;
