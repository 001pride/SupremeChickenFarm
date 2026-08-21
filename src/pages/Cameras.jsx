import StatCard from'../components/StatCard';
import Page from'../components/Page';
export default function Cameras(){
    return <Page title="Cameras" sub="Simulated poultry house visual monitoring">
        <div className="bg-[#17201a] rounded-2xl aspect-video max-w-4xl grid place-items-center text-white">
            <div className="text-center">
                <div className="text-5xl">🐔 🐔 🐔</div>
                <b>HOUSE 01 • CAMERA 01</b>
                <div className="text-xs text-green-300">● LIVE SIMULATION</div>
                </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 mt-5">
                    <StatCard label="Bird activity" value="NORMAL"/>
                    <StatCard label="Distribution" value="NORMAL"/>
                    <StatCard label="Crowding" value="NONE"/>
                    </div>
                    </Page>
                    }
