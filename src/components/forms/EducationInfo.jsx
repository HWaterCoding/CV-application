import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

import EducationEntry from "./EducationEntry.jsx"

export default function EducationInfo({ educationInfo, onChangeEducation, onAddEducation, onDeleteEducation }){
    return (
        <section className="education-info">
            <button 
                onClick={onAddEducation}
                className="add-button"
            >
                <FontAwesomeIcon icon={faCirclePlus} className="add-icon"/>
                Add Educational Experience
            </button>

            <div className="education-entries">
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