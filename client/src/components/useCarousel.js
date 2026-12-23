import { useCallback, useEffect, useRef, useState } from 'react';

const MOVE_MS = 700;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);
const stepOf = (row) => row.children[1].offsetLeft - row.children[0].offsetLeft;

// Moves a row of items one by one, all the time, in an endless loop.
// The row must show its items twice, so the loop has no visible jump.
export function useCarousel(count, seconds) {
  const track = useRef(null);
  const frame = useRef(0);
  const position = useRef(0);
  const touching = useRef(false);
  const [current, setCurrent] = useState(0);
  const [moves, setMoves] = useState(0);

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (track.current) track.current.style.scrollSnapType = '';
  }, []);

  // The movement is drawn here because browsers skip their own smooth scrolling
  // when animations are turned off in Windows.
  const goTo = useCallback((target) => {
    const row = track.current;
    const step = stepOf(row);
    let start = row.scrollLeft;
    if (target < 0 || target > count) {
      // Jump to the same item in the other copy, then move from there.
      const shift = target < 0 ? count : -count;
      start += shift * step;
      target += shift;
    }
    cancelAnimationFrame(frame.current);
    row.style.scrollSnapType = 'none';
    row.scrollLeft = start;
    position.current = target;
    setCurrent(target % count);

    const distance = target * step - start;
    const began = performance.now();
    const draw = (now) => {
      const progress = Math.min(Math.max((now - began) / MOVE_MS, 0), 1);
      row.scrollLeft = start + distance * ease(progress);
      if (progress < 1) frame.current = requestAnimationFrame(draw);
      else stop();
    };
    frame.current = requestAnimationFrame(draw);
  }, [count, stop]);

  // "moves" restarts the timer after a click or swipe, so the next move does not come too soon.
  useEffect(() => {
    const timer = setInterval(() => {
      const { top, bottom } = track.current.getBoundingClientRect();
      const onScreen = !document.hidden && bottom > 0 && top < window.innerHeight;
      if (onScreen && !touching.current) goTo(position.current + 1);
    }, seconds * 1000);
    return () => clearInterval(timer);
  }, [seconds, goTo, moves]);

  useEffect(() => stop, [stop]);

  const byUser = (target) => {
    goTo(target);
    setMoves((value) => value + 1);
  };

  return {
    current,
    next: () => byUser(position.current + 1),
    previous: () => byUser(position.current - 1),
    show: byUser,
    trackProps: {
      ref: track,
      onTouchStart: () => {
        touching.current = true;
        stop();
      },
      onTouchEnd: () => {
        touching.current = false;
        setMoves((value) => value + 1);
      },
      onTouchCancel: () => { touching.current = false; },
      // Keeps the position right after a swipe.
      onScrollEnd: ({ currentTarget: row }) => {
        if (row.style.scrollSnapType === 'none') return;
        position.current = Math.round(row.scrollLeft / stepOf(row));
        setCurrent(position.current % count);
      },
    },
  };
}
