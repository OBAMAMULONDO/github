const map = {
  EXPIRED:     'bg-med-danger text-white',
  NEAR_EXPIRY: 'bg-med-warn  text-white',
  GOOD:        'bg-med-safe  text-white',
};
const label = { EXPIRED: 'Expired', NEAR_EXPIRY: 'Near Expiry', GOOD: 'Safe' };
export default function StatusBadge({ status }) {
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'bg-slate-400 text-white'}`}>
      {label[status] || status}
    </span>
  );
}
