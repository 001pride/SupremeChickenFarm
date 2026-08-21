import StatusBadge from'./StatusBadge';
export default function SensorCard({label,value,unit='',status='normal'}){
    return <div className="bg-white rounded-xl border p-4 shadow-sm">
        <div className="flex justify-between text-xs text-gray-500">
            <span>{label}</span>
            <StatusBadge status={status}/>
            </div>
            <b className="text-2xl block mt-3">
                {value}<small className="text-sm font-normal text-gray-500 ml-1">
                    {unit}</small></b>
                    </div>}
