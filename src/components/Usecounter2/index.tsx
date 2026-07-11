import { useCallback, useState } from 'react';

/**
 * Usecounter2 Exercise
 *
 * TODO: Describe the objective of this exercise
 */

// Custom Hooks
// ---------------------

// Add your custom hooks here

// Component
// ---------------------

const Usecounter2 = () => {
  const { count, increment, decrement, reset, setCount } = useCounter();

  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount((currVal) => {
      return currVal + 1;
    });
  }, [count]);

  const decrement = useCallback(() => {
    setCount((currVal) => {
      return currVal - 1;
    });
  }, [count]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  return {
    count,
    increment,
    decrement,
    reset,
    setCount,
  };
}

export default Usecounter2;
