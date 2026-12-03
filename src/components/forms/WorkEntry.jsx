export default function WorkEntry({ workExperience }){
    return (
        <div className="work-entry">
            <form>
                <div>
                    <label htmlFor="jobPosition">Position:</label>
                    <input 
                        type="text"
                        id="jobPosition"
                        value={""}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="companyName">Company Name:</label>
                    <input 
                        type="text"
                        id="companyName"
                        value={""}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="responsibilities">Main Responsibilities:</label>
                    <input 
                        type="text"
                        id="responsibilities"
                        value={""}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="startDate">Start Date:</label>
                    <input 
                        type="date"
                        id="startDate"
                        value={""}
                        onChange={""}
                    />
                </div>
                <div>
                    <label htmlFor="endDate">End Date:</label>
                    <input 
                        type="date"
                        id="endDate"
                        value={""}
                        onChange={""}
                    />
                </div>

                <button type="button">Delete</button>
            </form>
        </div>
    )
}