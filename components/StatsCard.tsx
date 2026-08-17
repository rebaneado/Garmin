interface StatsCardProps {
  label: string;
  value: number;
  unit?: string;
  icon?: React.ReactNode;
}

export default function StatsCard({ label, value, unit = '', icon }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-garmin">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {value.toLocaleString()}
            {unit && <span className="text-gray-500 text-lg ml-1">{unit}</span>}
          </p>
        </div>
        {icon && <div className="text-garmin text-3xl">{icon}</div>}
      </div>
    </div>
  );
}
