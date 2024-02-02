export default function TimerLabel({ isBreaktime, isLongbreak }: TimerLabel) {
  return (
    <div className="text-2xl mb-5">{isBreaktime ? isLongbreak ? "let's stretch" : "break time" : "lets focus!"}</div>
  );
}

interface TimerLabel {
  isBreaktime: boolean,
  isLongbreak: boolean,
}