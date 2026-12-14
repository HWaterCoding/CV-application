import AboutMe from "./forms/AboutMe";
import EducationInfo from "./forms/EducationInfo";
import PersonalInfo from "./forms/PersonalInfo";
import WorkInfo from "./forms/WorkInfo";

export default function CVEditor({ 
        personalInfo, 
        educationInfo, 
        workInfo, 
        aboutMe,

        onPersonalInfoChange, 

        onChangeEducation, 
        onAddEducation,
        onDeleteEducation,

        onChangeWork, 
        onAddWork,
        onDeleteWork,
        
        onAboutMeChange })
    {
    return (
        <div className="cv-editor">
            <div className="personal-info-section">
                <h2>Personal Information</h2>
                <PersonalInfo 
                    personalInfo={personalInfo} 
                    onPersonalInfoChange={onPersonalInfoChange}
                />
            </div>
            <div className="education-info-section">
                <h2>Education</h2>
                <EducationInfo 
                    educationInfo={educationInfo} 
                    onChangeEducation={onChangeEducation} 
                    onAddEducation={onAddEducation}
                    onDeleteEducation={onDeleteEducation}
                />
            </div>
            <div className="work-info-section">
                <h2>Work Experience</h2>
                <WorkInfo 
                    workInfo={workInfo}
                    onChangeWork={onChangeWork} 
                    onAddWork={onAddWork}
                    onDeleteWork={onDeleteWork}
                />
            </div>
            <div className="about-me-section">
                <AboutMe 
                    aboutMe={aboutMe}
                    onAboutMeChange={onAboutMeChange}
                />
            </div>
        </div>
    )
}