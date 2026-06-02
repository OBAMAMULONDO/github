const colors = {
  available: 'bg-green-500',
  reserved:  'bg-yellow-500',
  occupied:  'bg-red-500',
  maintenance:'bg-slate-500',
};
export default function SlotCard({ slot, onReserve }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-bold text-lg">{slot.code}</span>
        <span className={`text-white text-xs px-2 py-0.5 rounded ${colors[slot.status]}`}>
          {slot.status}
        </span>
      </div>
      <div className="text-sm text-slate-500">Floor {slot.floor} · {slot.type}</div>
      {slot.status === 'available' && (
        <button onClick={() => onReserve(slot)}
          className="mt-2 bg-blue-600 text-white py-1.5 rounded text-sm">
          Reserve
        </button>
      )}
    </div>
  );
}
