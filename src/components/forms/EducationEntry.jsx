export default function EducationEntry( educationInfo, onChangeEducation, onDeleteEducation ){
    return (
        <div className="education-entry">
            <form>
                <div>
                    <label htmlFor="programTitle">Title of Program:</label>
                    <input 
                        type="text"
                        id="programTitle"
                        value={educationInfo}
                        onChange={(event) => 
                            onChangeEducation("programTitle", event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="instituteName">Institute Name:</label>
                    <input 
                        type="text"
                        id="instituteName"
                        value={educationInfo}
                        onChange={(event) => 
                            onChangeEducation("instituteName", event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="enrollmentDate">Date of Enrollment</label>
                    <input 
                        type="date"
                        id="enrollmentDate"
                        value={educationInfo}
                        onChange={(event) => 
                            onChangeEducation("enrollmentDate", event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="graduationDate">Date of Graduation</label>
                    <input 
                        type="date"
                        id="graduationDate"
                        value={educationInfo}
                        onChange={(event) => 
                            onChangeEducation("graduationDate", event.target.value)
                        }
                    />
                </div>

                <button 
                    type="button"
                    onClick={onDeleteEducation}
                >
                    Delete
                </button>

            </form>
        </div>
    )
}