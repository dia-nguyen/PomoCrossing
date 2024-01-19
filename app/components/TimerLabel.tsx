export default function TimerLabel({ isBreaktime, isLongbreak }: TimerLabel) {
  return (
    <div className="mb-2 font-medium">{isBreaktime ? isLongbreak ? "let's stretch" : "break time" : "lets focus!"}</div>
  );
}

interface TimerLabel {
  isBreaktime: boolean,
  isLongbreak: boolean,
}