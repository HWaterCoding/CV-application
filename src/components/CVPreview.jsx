export default function CVPreview({ personalInfo, educationInfo, workInfo, aboutMe }){
    return (
        <article className="cv-preview">
            <div className="cv-header">
                <h1>{personalInfo.firstName} {personalInfo.lastName}</h1>
                <div className="personal-info-list">
                    <p>{personalInfo.address}</p>
                    <p>{personalInfo.phoneNumber}</p>
                    <p>{personalInfo.email}</p>
                </div>
            </div>

            <div className="about-me-preview">
                <h4>About Me</h4>
                <hr className="line-break"></hr>
                <p>{aboutMe}</p>
            </div>

            <div className="education-preview">
                <h4>Education</h4>
                <hr className="line-break"></hr>
                {educationInfo.map(info =>
                    <div>
                        <p>{info.programTitle}</p>
                        <p>{info.instituteName}</p>
                        <p>{info.enrollmentDate}</p>
                        <p>{info.graduationDate}</p>
                    </div>
                )}
            </div>

            <div className="work-preview">
                <h4>Work Experience</h4>
                <hr className="line-break"></hr>
            </div>
        </article>
    )
}