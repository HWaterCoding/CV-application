import AboutMe from "./forms/AboutMe";
import EducationInfo from "./forms/EducationInfo";
import PersonalInfo from "./forms/PersonalInfo";
import WorkInfo from "./forms/WorkInfo";

export default function CVEditor({ personalInfo, educationInfo, workInfo, aboutMe }){
    return (
        <div className="cv-editor">
            <div className="personal-info-section">
                <PersonalInfo personalInfo={personalInfo}/>
            </div>
            <div className="education-info-section">
                <EducationInfo educationInfo={educationInfo}/>
            </div>
            <div className="work-info-section">
                <WorkInfo workInfo={workInfo}/>
            </div>
            <div className="about-me-section">
                <AboutMe aboutMe={aboutMe}/>
            </div>
        </div>
    )
}