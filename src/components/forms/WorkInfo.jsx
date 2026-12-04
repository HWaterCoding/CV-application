import WorkEntry from "./WorkEntry.jsx"

export default function WorkInfo({ workInfo, handleAddWork, handleDeleteWork }){
    return (
        <section className="education-info">
            <h2>Work History</h2>
            <button onClick={handleAddWork}>Add Work Experience</button>
            <div className="work-entries">
                {/* Map through workInfo array to create workEntry components */}
                {workInfo.map((info)=>
                    <WorkEntry 
                        workExperience={info}
                        onChange={handleAddWork}
                        onDelete={handleDeleteWork}
                    />
                )}
            </div>
        </section>
    )
}