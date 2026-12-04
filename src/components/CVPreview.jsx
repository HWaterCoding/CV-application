export default function CVPreview({ personalInfo, education, workExperience, aboutMe }){
    return (
        <article className="cv-preview">
            <div className="personal-info-preview">
                <h1>{personalInfo.firstName} {personalInfo.lastName}</h1>
                <p>{personalInfo.phoneNumber}</p>
                <p>{personalInfo.email}</p>
                <p>{personalInfo.address}</p>
            </div>

            <div className="education-preview">
                <h1>Education History</h1>
            </div>

            <div className="work-preview">
                <h1>Work Experience</h1>
            </div>

            <div className="about-me-preview">
                <h1>About Me</h1>
                <p>{aboutMe}</p>
            </div>
        </article>
    )
}