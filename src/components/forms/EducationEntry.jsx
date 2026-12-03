export default function EducationEntry(){

    // This will be the actual entry (form) that will get appended to the educationInfo section

    return (
        <div className="education-entry">
            <form>
                <div>
                    <label htmlFor="">Title of Program:</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Institute Name:</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Date of Enrollment</label>
                    <input type="date" />
                </div>
                <div>
                    <label htmlFor="">Date of Graduation</label>
                    <input type="date" />
                </div>

                <button type="button">Delete</button>
            </form>
        </div>
    )
}