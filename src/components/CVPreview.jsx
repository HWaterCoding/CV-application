export default function CVPreview({ cvRef, personalInfo, educationInfo, workInfo, aboutMe }){
    return (
        <article className="cv-preview" ref={cvRef}>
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
                    <div className="entry" key={info.id}>
                        <div className="entry-row">
                            <p>{info.programTitle}</p>
                            <p>{info.enrollmentDate} - {info.graduationDate}</p>
                        </div>
                        <p><b>{info.instituteName}</b></p>
                    </div>
                )}
            </div>

            <div className="work-preview">
                <h4>Work Experience</h4>
                <hr className="line-break"></hr>
                {workInfo.map(info =>
                    <div className="entry" key={info.id}>
                        <div className="entry-row">
                            <p>{info.position}, <b>{info.companyName}</b></p>
                            <p>{info.startDate} - {info.endDate}</p>
                        </div>

                        <ul className="responsibilities-list">
                            {info.responsibilities
                                .split("\n")
                                .map(responsibility => responsibility.trim())
                                .filter(responsibility => responsibility !== "")
                                .map((responsibility, index) =>
                                    <li key={index}>
                                        {responsibility}
                                    </li>
                                )
                            }
                        </ul>
                    </div>
                )}
            </div>
        </article>
    )
}