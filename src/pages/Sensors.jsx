import{useFarm}from'../App';
import SensorCard from'../components/SensorCard';
import Page from'../components/Page';
export default function Sensors(){
    const{state}=useFarm(),s=state.sensors;
    return <Page title="Live Sensors" sub="Simulated telemetry from House 01">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[['Temperature',s.temperature,'°C'],
            ['Humidity',s.humidity,'%'],
            ['Ammonia',s.ammonia,'ppm'],
            ['CO₂',s.co2,'ppm'],
            ['Water consumption',s.waterConsumption,'L/day'],
            ['Tank level',s.tankLevel,'%'],
            ['Feed level',s.feedLevel,'kg'],
            ['Activity',s.activity,'%']].map(x=><SensorCard key={x[0]} 
                label={x[0]} 
                value={x[1]} 
                unit={x[2]}/>)
            }
            </div>
            </Page>
            }
