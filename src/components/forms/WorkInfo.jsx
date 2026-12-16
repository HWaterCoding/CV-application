import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

import WorkEntry from "./WorkEntry.jsx"

export default function WorkInfo({ workInfo, onChangeWork, onAddWork, onDeleteWork }){
    return (
        <section className="work-info">
            <button 
                onClick={onAddWork}
                className="add-button"
            >
                <FontAwesomeIcon icon={faCirclePlus} className="add-icon"/>
                Add Work Experience
            </button>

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