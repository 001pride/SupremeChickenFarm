export default function StatCard({label,value,sub=''}){
    return <div className="bg-white rounded-xl border p-4 shadow-sm">
        <div className="text-xs text-gray-500">
            {label}
            </div>
            <div className="text-2xl font-bold mt-2">
                {value}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                    {sub}
                    </div>
                    </div>
                    }
