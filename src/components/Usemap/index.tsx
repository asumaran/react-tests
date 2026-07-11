import { Fragment, useState } from 'react';

/**
 * Usemap Exercise
 *
 * TODO: Describe the objective of this exercise
 */

// Custom Hooks
// ---------------------

// Add your custom hooks here

// Component
// ---------------------

const Usemap = () => {
  const { map, set, setAll, reset, remove } = useMap([['key', '🆕']]);

  return (
    <div>
      <button onClick={() => set(String(Date.now()), '📦')}>Add</button>
      <button
        onClick={() =>
          setAll([
            ['hello', '👋'],
            ['data', '📦'],
          ])
        }
      >
        Set new data
      </button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => remove('hello')} disabled={!map?.has('hello')}>
        Remove "hello"
      </button>
      <pre>
        Map (
        {Array.from(map.entries()).map(([key, value]) => (
          <Fragment key={key}>{`\n  ${key}: ${value}`}</Fragment>
        ))}
        <br />)
      </pre>
    </div>
  );
};

function useMap(initialValue) {
  const [map, setMap] = useState(new Map(initialValue));

  const set = (key, val) => {
    setMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(key, val);
      return newMap;
    });
  };

  const setAll = (maps) => {
    setMap(new Map(maps));
  };

  const reset = () => {
    setMap(new Map());
  };

  const remove = (key: string) => {
    setMap((prev) => {
      const newMap = new Map(prev);
      newMap.delete(key);
      return newMap;
    });
  };

  return {
    map,
    set,
    setAll,
    reset,
    remove,
  };
}

export default Usemap;
