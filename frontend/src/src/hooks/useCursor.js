import { useEffect, useState } from 'react';

export default function useCursor() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    const move = (event) => {
      setCursor({ x: event.clientX, y: event.clientY, visible: true });
    };

    const leave = () => setCursor((value) => ({ ...value, visible: false }));

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
    };
  }, []);

  return cursor;
}
