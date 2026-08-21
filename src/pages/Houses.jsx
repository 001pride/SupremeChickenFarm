import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import Page from'../components/Page';
export default function Houses(){
    const{state}=useFarm();
    return <Page title="Houses" sub="Poultry house overview">
        <div className="bg-white rounded-xl border p-5">
            <b className="text-lg">House 01</b>
            <p className="text-sm text-gray-500">
                Broilers • {state.farm.birds.toLocaleString()} 
                birds • {state.farm.batchId}
            </p>
        <div className="grid sm:grid-cols-4 gap-4 mt-5">
            <StatCard label="Temperature" value={`${state.sensors.temperature}°C`}/>
            <StatCard label="Humidity" value={`${state.sensors.humidity}%`}/>
            <StatCard label="NH₃" value={`${state.sensors.ammonia} ppm`}/>
            <StatCard label="Age" value={`${state.farm.age} days`}/>
            </div>
            </div>
            </Page>
            }
