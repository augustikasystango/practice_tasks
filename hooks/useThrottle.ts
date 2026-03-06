import { useEffect, useRef, useState } from "react";

export const useThrottle = (value, delay) => {
  const [throttleValue, setThrottleValue] = useState();
  const flagRef = useRef(true);
  useEffect(() => {
    if (flagRef.current) {
      setThrottleValue(value);
      flagRef.current = false;
    }
    setTimeout(() => {
      flagRef.current = true;
    }, delay);
  }, [value, delay]);

  return throttleValue;
};
