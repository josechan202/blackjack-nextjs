export function ActionButtons({ onHit, onStand }: { onHit: () => void; onStand: () => void }) {
  return (
    <div className="flex gap-4">
      <button onClick={onHit} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">
        Hit
      </button>
      <button onClick={onStand} className="px-6 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700">
        Stand
      </button>
    </div>
  )
}
