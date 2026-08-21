import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import Page from'../components/Page';
export default function Feed(){
    const{state}=useFarm(),f=state.feed;
    return <Page title="Feed Management" sub="Inventory and feed performance">
        <div className="grid sm:grid-cols-3 gap-4 mb-5">
            {[['Starter',f.inventory.starter],['Grower',f.inventory.grower],
            ['Finisher',f.inventory.finisher]].map(x=><StatCard key={x[0]} label={x[0]} value={`${x[1]} kg`}/>)
            }
        </div>
        <div className="bg-white rounded-xl border p-5">Daily consumption <b>
            {f.dailyConsumption} kg</b> • FCR <b>
                {f.fcr}</b> • Target <b>
                    {f.targetFcr}</b>
        </div>
        </Page>
}
