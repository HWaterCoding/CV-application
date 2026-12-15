export default function EducationEntry({ id, educationInfo, onChangeEducation, onDeleteEducation }){
    return (
        <div className="education-entry">
            <div className="entry-inputs">
                <label htmlFor="programTitle">Title of Program:</label>
                <input 
                    type="text"
                    id="programTitle"
                    placeholder="Software Engineering"
                    value={educationInfo.programTitle}
                    onChange={(event) => 
                        onChangeEducation("programTitle", event.target.value, id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor="instituteName">Institute Name:</label>
                <input 
                    type="text"
                    id="instituteName"
                    placeholder="Real College"
                    value={educationInfo.instituteName}
                    onChange={(event) => 
                        onChangeEducation("instituteName", event.target.value, id)
                    }
                />
            </div>
            <div className="dates-div">
                <div>
                    <label htmlFor="enrollmentDate">Date of Enrollment:</label>
                    <input 
                        type="date"
                        id="enrollmentDate"
                        value={educationInfo.enrollmentDate}
                        onChange={(event) => 
                            onChangeEducation("enrollmentDate", event.target.value, id)
                        }
                    />
                </div>

                <div>
                    <label htmlFor="graduationDate">Date of Graduation:</label>
                    <input 
                        type="date"
                        id="graduationDate"
                        value={educationInfo.graduationDate}
                        onChange={(event) => 
                            onChangeEducation("graduationDate", event.target.value, id)
                        }
                    />
                </div>
            </div>

            <button 
                className="delete-button" 
                type="button"
                onClick={() => onDeleteEducation(id)}
            >
                Delete
            </button>
        </div>
    )
}