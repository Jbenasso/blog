type TimerProps = {
  time: string;
  label: string;
};

export default function TimerCard({ time, label }: TimerProps) {
  return (
    <div className="bg-[#EDAFB8] text-[#4A5759] p-4 rounded-xl shadow text-center">
      <p className="text-xl font-bold">{time}</p>
      <p className="text-sm">{label}</p>
    </div>
  );
}
