import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import ChartCard from'../components/ChartCard';
import Page from'../components/Page';
export default function Analytics(){
    const{state}=useFarm();
    const data=[.18,.48,.82,1.25,1.55,1.73].map((v,i)=>({day:`D${[7,14,21,28,35,42][i]}`,value:v}));
    return <Page title="Production Analytics" sub="Batch performance and growth forecast">
        <ChartCard title="Average weight" data={data}/>
        <div className="grid sm:grid-cols-4 gap-4 mt-5">
            <StatCard label="Avg weight" value={`${state.farm.avgWeight} kg`}/>
            <StatCard label="Target" value={`${state.farm.targetWeight} kg`}/>
            <StatCard label="FCR" value={state.feed.fcr}/>
            <StatCard label="Mortality" value={`${state.farm.mortality}%`}/>
        </div>
    </Page>
}
