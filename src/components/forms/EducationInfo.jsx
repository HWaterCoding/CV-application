export default function EducationInfo(){
    function handleAddEducation(){
        // Create a new education entry component and append it 
    }

    return (
        <section className="education-info">
            <h2>Education</h2>

            <button onClick={handleAddEducation}>Add Educational Experience</button>
            <div className="education-entries">
                {/* map through array of entries here */}
            </div>
        </section>
    )
}