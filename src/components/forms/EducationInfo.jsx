export default function EducationInfo({ educationInfo, handleAddEducation }){
    return (
        <section className="education-info">
            <h2>Education</h2>

            <button onClick={handleAddEducation}>Add Educational Experience</button>
            <div className="education-entries">
                {/* map through "educationInfo" array here and create EducationEntry components */}
            </div>
        </section>
    )
}