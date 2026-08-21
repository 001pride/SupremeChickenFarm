import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import ChartCard from'../components/ChartCard';
import Page from'../components/Page';
export default function Water(){
    const{state}=useFarm(),w=state.water;
    return <Page title="Water Management" sub="Water supply and consumption">
        <div className="grid sm:grid-cols-3 gap-4 mb-5">
            {[['Tank level',w.tankLevel+'%'],
            ['Today',w.today+' L'],
            ['7-day average',w.average7d+' L']].map(x=><StatCard key={x[0]} label={x[0]} value={x[1]}/>)}
            </div>
            <ChartCard title="Water consumption — 7 days" data={w.history.map((v,i)=>({day:`D${i+1}`,value:v}))}/>
        
            </Page>
}
