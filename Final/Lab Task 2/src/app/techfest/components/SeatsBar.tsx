
type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({
  booked,
  seats,
}: SeatsBarProps) {
  const percentage = (booked / seats) * 100;

  const isFull = booked >= seats;

  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm">
        <span>Seats Booked</span>
        <span>{booked}/{seats}</span>
      </div>

      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={`h-2 rounded-full ${
            isFull ? "bg-red-500" : "bg-blue-500"
          }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
