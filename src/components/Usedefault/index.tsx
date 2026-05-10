import { useState } from 'react';

function useDefault<T>(
  defaultValue: T,
  initialValue: T,
): [T, (val: T | null | undefined) => void] {
  // throw 'Not implemented';

  const [val, setVal] = useState<T>(initialValue);

  function setValInternal(val: T | null | undefined) {
    if (val === null || val === undefined) {
      setVal(defaultValue);
    } else {
      setVal(val);
    }
  }

  return [val, setValInternal];
}

export default function Component() {
  const initialUser = { name: 'Marshall' };
  const defaultUser = { name: 'Mathers' };
  const [user, setUser] = useDefault(defaultUser, initialUser);

  return (
    <div>
      <div>User: {user.name}</div>
      <input onChange={(e) => setUser({ name: e.target.value })} />
      <button onClick={() => setUser(null)}>reset</button>
    </div>
  );
}
