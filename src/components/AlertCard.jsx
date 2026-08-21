import StatusBadge from'./StatusBadge';
export default function AlertCard({alert,onAcknowledge}){
    return <div className="bg-white rounded-xl border p-4 flex justify-between gap-3"><div>
        <StatusBadge status={alert.level}>{alert.level}</StatusBadge>
        <b className="block mt-2">{alert.title}</b>
        <p className="text-sm text-gray-500 mt-1">
            {alert.message}</p>
            </div>
            {onAcknowledge&&<button onClick={onAcknowledge} className="text-xs border rounded-lg px-3 h-9">
                Acknowledge</button>}
            </div>}
