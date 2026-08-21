import{useFarm}from'../App';
import Page from'../components/Page';
export default function Finance(){
    const{state}=useFarm(),
    f=state.finance,
    total=Object.values(f.costs).reduce((a,b)=>a+b,0),
    margin=f.projectedRevenue-total;
    return <Page title="Finance" sub="Current batch cost and profitability forecast">
        <div className="bg-white rounded-xl border p-5 max-w-3xl">
            {Object.entries(f.costs).map(x=><div className="flex justify-between border-b pb-2 mb-2" key={x[0]}>
                <span className="capitalize">{x[0]}</span>
                <b>₣{x[1].toLocaleString()}</b>
                </div>)
            }
        <div className="flex justify-between mt-4">
            <b>Total cost</b>
            <b>₣{total.toLocaleString()}</b>
        </div>
        <div className="flex justify-between mt-2">
            <span>Projected revenue</span>
            <b>₣{f.projectedRevenue.toLocaleString()}</b>
        </div>
        <div className="mt-5 p-4 bg-green-50 rounded-xl">
            <small>PROJECTED MARGIN</small>
            <div className="text-2xl font-bold">
                ₣{margin.toLocaleString()}
            </div>
        </div>
        </div>
        </Page>
        }
