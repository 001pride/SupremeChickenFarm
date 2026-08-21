import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import Page from'../components/Page';
export default function Batches(){
    const{state}=useFarm(),b=state.batch;
    return <Page title="Batch Management" sub="Current production cycle">
        <div className="bg-white rounded-xl border p-5"><b className="text-lg">
            {b.id}</b>
            <p className="text-sm text-gray-500">
                {b.type} • {b.birds.toLocaleString()} birds • {b.house}
                </p>
                <div className="grid sm:grid-cols-3 gap-4 mt-5">
                    <StatCard label="Arrival" value={b.arrival}/>
                    <StatCard label="Age" value={`${b.age} days`}/>
                    <StatCard label="Harvest" value={b.expectedHarvest}/>
                </div>
        </div>
</Page>
                    }
