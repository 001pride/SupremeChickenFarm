export default function StatusBadge({status='normal',children}){
    const c={normal:'bg-green-100 text-green-800',
        warning:'bg-orange-100 text-orange-800',
        critical:'bg-red-100 text-red-800',
        info:'bg-blue-100 text-blue-800'}[status]||'bg-green-100 text-green-800';
        return <span className={`px-2 py-1 rounded-full text-[11px] font-semibold ${c}`}>
            {children||status}
            </span>
            }
