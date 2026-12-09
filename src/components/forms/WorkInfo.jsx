import WorkEntry from "./WorkEntry.jsx"

export default function WorkInfo({ workInfo, onChangeWork, onAddWork, onDeleteWork }){
    return (
        <section className="education-info">
            <h2>Work History</h2>
            
            <button onClick={onAddWork}>Add Work Experience</button>

            {/* Probably change this div to an <ol> */}
            <div className="work-entries">
                {workInfo.map((info)=>
                    <WorkEntry 
                        key={info.id}
                        workInfo={info}
                        onChangeWork={onChangeWork}
                        onDeleteWork={onDeleteWork}
                    />
                )}
            </div>
        </section>
    )
}