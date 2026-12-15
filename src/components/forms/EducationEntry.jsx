export default function EducationEntry({ educationInfo, onChangeEducation, onDeleteEducation }){
    return (
        <div className="education-entry">
            <div className="entry-inputs">
                <label htmlFor={`programTitle-${educationInfo.id}`}>Title of Program:</label>
                <input 
                    type="text"
                    id={`programTitle-${educationInfo.id}`}
                    placeholder="Software Engineering"
                    value={educationInfo.programTitle}
                    onChange={(event) => 
                        onChangeEducation("programTitle", event.target.value, educationInfo.id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor={`instituteName-${educationInfo.id}`}>Institute Name:</label>
                <input 
                    type="text"
                    id={`instituteName-${educationInfo.id}`}
                    placeholder="Real College"
                    value={educationInfo.instituteName}
                    onChange={(event) => 
                        onChangeEducation("instituteName", event.target.value, educationInfo.id)
                    }
                />
            </div>
            <div className="dates-div">
                <div>
                    <label htmlFor={`enrollmentDate-${educationInfo.id}`}>Date of Enrollment:</label>
                    <input 
                        type="date"
                        id={`enrollmentDate-${educationInfo.id}`}
                        value={educationInfo.enrollmentDate}
                        onChange={(event) => 
                            onChangeEducation("enrollmentDate", event.target.value, educationInfo.id)
                        }
                    />
                </div>

                <div>
                    <label htmlFor={`graduationDate-${educationInfo.id}`}>Date of Graduation:</label>
                    <input 
                        type="date"
                        id={`graduationDate-${educationInfo.id}`}
                        value={educationInfo.graduationDate}
                        onChange={(event) => 
                            onChangeEducation("graduationDate", event.target.value, educationInfo.id)
                        }
                    />
                </div>
            </div>

            <button 
                className="delete-button" 
                type="button"
                onClick={() => onDeleteEducation(educationInfo.id)}
            >
                Delete
            </button>
        </div>
    )
}