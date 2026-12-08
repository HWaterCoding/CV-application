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
        handleChangeEducation, 
        handleDeleteEducation, 
        handleChangeWork, 
        handleDeleteWork, 
        onAboutMeChange })
    {
    return (
        <div className="cv-editor">
            <div className="personal-info-section">
                <PersonalInfo 
                    personalInfo={personalInfo} 
                    onPersonalInfoChange={onPersonalInfoChange}
                />
            </div>
            <div className="education-info-section">
                <EducationInfo 
                    educationInfo={educationInfo} 
                    onChange={handleChangeEducation} 
                    onDelete={handleDeleteEducation}
                />
            </div>
            <div className="work-info-section">
                <WorkInfo 
                    workInfo={workInfo}
                    onChange={handleChangeWork} 
                    onDelete={handleDeleteWork}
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