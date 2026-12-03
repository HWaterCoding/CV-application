export default function EducationInfo(){
    // school name, title of study, dates attended, etc...

    // Create a state variable here to track all "entries". Should be an array. 
    //Then the button will add a new entry to that array
    //Then map through that array to create a component off that entry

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