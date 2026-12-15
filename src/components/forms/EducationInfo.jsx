import EducationEntry from "./EducationEntry.jsx"

export default function EducationInfo({ educationInfo, onChangeEducation, onAddEducation, onDeleteEducation }){
    return (
        <section className="education-info">
            <button 
                onClick={onAddEducation}
                className="add-button"
            >
                Add Educational Experience
            </button>

            <div className="education-entries">
                {educationInfo.map((info)=>
                    <EducationEntry 
                        key={info.id}
                        id={info.id}
                        educationInfo={info}
                        onChangeEducation={onChangeEducation}
                        onDeleteEducation={onDeleteEducation}
                    />
                )}
            </div>
        </section>
    )
}