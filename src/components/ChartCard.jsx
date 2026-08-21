import{LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer}from'recharts';
export default function ChartCard({title,data}){
    return <div className="bg-white rounded-xl border p-4 shadow-sm">
        <b>{title}</b><div className="h-56 mt-3">
            <ResponsiveContainer>
                <LineChart data={data}>
                    <XAxis dataKey="day" fontSize={11}/>
                    <YAxis fontSize={11}/>
                    <Tooltip/>
                    <Line type="monotone" dataKey="value" stroke="#15803d" strokeWidth={2} dot={false}/>
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
}
