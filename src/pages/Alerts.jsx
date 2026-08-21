import{useFarm}from'../App';
import AlertCard from'../components/AlertCard';
import Page from'../components/Page';
export default function Alerts(){
    const{state,setState}=useFarm();
    return <Page title="Alerts" sub="Farm events requiring attention">
        <div className="space-y-3">
            {state.alerts.map((a,i)=><AlertCard key={i} alert={a} 
            onAcknowledge={()=>setState(x=>({...x,alerts:x.alerts.filter((_,j)=>j!==i)}))}/>
        )}
        </div>
        </Page>
        }
