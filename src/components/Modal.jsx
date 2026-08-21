export default function Modal({open,title,children,onClose}){
    if(!open)return null;
    return <div className="fixed inset-0 bg-black/40 z-50 grid place-items-center p-4">
        <div className="bg-white rounded-2xl p-5 w-full max-w-lg">
            <div className="flex justify-between mb-4">
                <b>{title}</b>
                <button onClick={onClose}>✕</button>
            </div>
            {children}
        </div>
    </div>
}
