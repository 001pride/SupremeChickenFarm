import Page from'../components/Page';
export default function Records(){
    const rows=[['12 Aug','Birds received','Manager'],
    ['13 Aug','Newcastle vaccine','Manager'],
    ['17 Aug','2 mortality','Attendant'],
    ['20 Aug','Feed program checked','Manager']];
    return <Page title="Digital Records" sub="Simple farm activity history">
        <div className="bg-white rounded-xl border overflow-hidden">
            {rows.map(r=><div className="grid grid-cols-3 p-4 border-b text-sm" key={r.join('-')}>
                {r.map(x=><span key={x}>{x}</span>)}
                </div>)
            }
        </div>
        </Page>
        }
