export default function WorkEntry({ workExperience, onChange, onDelete }){
    return (
        <div className="work-entry">
            <form>
                <div>
                    <label htmlFor="jobPosition">Position:</label>
                    <input 
                        type="text"
                        id="jobPosition"
                        value={workExperience.position}
                        onChange={onChange}
                    />
                </div>
                <div>
                    <label htmlFor="companyName">Company Name:</label>
                    <input 
                        type="text"
                        id="companyName"
                        value={workExperience.companyName}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="responsibilities">Main Responsibilities:</label>
                    <input 
                        type="text"
                        id="responsibilities"
                        value={workExperience.responsibilities}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="startDate">Start Date:</label>
                    <input 
                        type="date"
                        id="startDate"
                        value={workExperience.startDate}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="endDate">End Date:</label>
                    <input 
                        type="date"
                        id="endDate"
                        value={workExperience.endDate}
                        onChange={""}
                    />
                </div>

                <button 
                    type="button"
                    onClick={onDelete}    
                >
                    Delete
                </button>
            </form>
        </div>
    )
}