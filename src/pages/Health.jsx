import{useFarm}from'../App';
import StatCard from'../components/StatCard';
import StatusBadge from'../components/StatusBadge';
import Page from'../components/Page';
export default function Health(){
    const{state}=useFarm(),
    h=state.health;
    return <Page title="Flock Health" sub="Health indicators and observations">
        <div className="grid sm:grid-cols-4 gap-4 mb-5">
            {[['Total',h.total],
            ['Healthy',h.healthy],
            ['Observation',h.observation],
            ['Deaths',h.deaths]].map(x=><StatCard key={x[0]} label={x[0]} value={x[1]}/>)}
            </div>
            <div className="bg-white rounded-xl border p-5">
                <StatusBadge>LOW RISK</StatusBadge>
                <div className="grid sm:grid-cols-4 gap-4 mt-5">
                    {Object.entries(h.indicators).map(x=><div key={x[0]}>
                        <small className="text-gray-500 capitalize">
                            {x[0]}</small><b className="block">
                                {x[1]}</b></div>)}
                                </div>
                                </div>
                                </Page>
                                }
