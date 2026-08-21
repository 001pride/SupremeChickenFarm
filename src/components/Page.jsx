export default function Page({title,sub,children}){
    return <>
    <h1 className="text-2xl font-bold">{title}</h1>
    <p className="text-sm text-gray-500 mb-5">{sub}</p>
    {children}</>
    }
