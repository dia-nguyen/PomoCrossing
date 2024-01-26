import { useState, useEffect } from 'react';
import { formatTime } from './helpers';
import { TimerLengthProps } from './types';

function useCountdown(timerLength: TimerLengthProps, isCountingDown: boolean, isBreaktime: boolean, isLongbreak: boolean) {
  const [timeRemaining, setTimeRemaining] = useState(timerLength.focus * 60000);

  useEffect(() => {
    let interval: ReturnType<typeof setTimeout> = setTimeout(() => '', 1000);

    if (isCountingDown) {
      interval = setInterval(() => {
        setTimeRemaining((prevTimeRemaining) => {
          if (prevTimeRemaining <= 0) {
            clearInterval(interval); // Clear the interval when countdown reaches zero
            return 0;
          }
          return prevTimeRemaining - 1000;
        });
      }, 1000);
    } else {
      clearInterval(interval); // Clear the interval when not counting down
    }

    return () => clearInterval(interval); // Clear the interval when component unmounts
  }, [isCountingDown, timerLength]);

  useEffect(() => {
    if (isBreaktime) {
      setTimeRemaining((isLongbreak ? timerLength.longBreak : timerLength.shortBreak) * 60000);
    } else {
      setTimeRemaining(timerLength.focus * 60000);
    }
  }, [isBreaktime, isLongbreak, timerLength]);

  const formattedTime = formatTime(timeRemaining);
  return `${formattedTime.min} : ${formattedTime.sec}`;
}


export default useCountdown;
