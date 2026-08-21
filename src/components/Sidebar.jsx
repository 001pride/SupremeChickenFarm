import{Link,NavLink}from'react-router-dom';
const links=[['/manager','Dashboard'],
['/manager/orders','Client Orders'],
['/manager/houses','Houses'],
['/manager/sensors','Sensors'],
['/manager/controls','Controls'],
['/manager/alerts','Alerts'],
['/manager/feed','Feed'],
['/manager/water','Water'],
['/manager/health','Health'],
['/manager/cameras','Cameras'],
['/manager/analytics','Analytics'],
['/manager/batches','Batches'],
['/manager/records','Records'],
['/manager/finance','Finance'],
['/manager/simulation','Simulation']];
export default function Sidebar(){
    return <aside className="fixed hidden lg:block w-64 h-screen bg-[#14532d] text-white p-4 overflow-auto">
        <b className="block text-lg">SUPREME CHICKEN FARM</b>
        <small className="text-green-200">Smart Poultry Management</small>
        <nav className="mt-6">{links.map(([to,l])=><NavLink key={to} to={to} 
                end={to === '/manager'} className={({isActive})=>`block px-3 py-2 rounded-lg text-sm mb-1 ${isActive?'bg-white/15':'hover:bg-white/10'}`}>
            {l}
            </NavLink>)}
            </nav>
                        <div className="mt-6 border-t border-white/15 pt-4 space-y-2 text-sm">
                            <Link to="/" className="block px-3 py-2 rounded-lg hover:bg-white/10">View Client Portal</Link>
                            <button type="button" onClick={() => { sessionStorage.removeItem('scf-manager-auth'); window.location.href = '/manager/login'; }} className="w-full text-left px-3 py-2 rounded-lg text-green-100 hover:bg-white/10">Sign out</button>
                        </div>
                        </aside>}
