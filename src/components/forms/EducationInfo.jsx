import EducationEntry from "./EducationEntry.jsx"

export default function EducationInfo({ educationInfo, onChangeEducation, onAddEducation, onDeleteEducation }){
    return (
        <section className="education-info">
            <h2>Education</h2>

            <button onClick={onAddEducation}>Add Educational Experience</button>

            <div className="education-entries">
                {/* map through "educationInfo" array here and create EducationEntry components */}
                {educationInfo.map((info)=>
                    <EducationEntry 
                        key={info.id}
                        educationInfo={info}
                        onChangeEducation={onChangeEducation}
                        onDeleteEducation={onDeleteEducation}
                    />
                )}
            </div>
        </section>
    )
}