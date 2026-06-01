import { useEffect, useState } from 'react';

export default function useTypingEffect(words, speed = 60, pause = 1300) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIndex((value) => value + 1);
        }
      }
    }, deleting ? speed / 1.7 : speed);

    return () => clearTimeout(timeout);
  }, [words, index, text, deleting, speed, pause]);

  return text;
}
