import AboutMe from "./forms/AboutMe";
import EducationInfo from "./forms/EducationInfo";
import PersonalInfo from "./forms/PersonalInfo";
import WorkInfo from "./forms/WorkInfo";

export default function CVEditor({ 
        personalInfo, 
        educationInfo, 
        workInfo, 
        aboutMe, 
        handlePersonalInfoChange, 
        handleChangeEducation, 
        handleDeleteEducation, 
        handleChangeWork, 
        handleDeleteWork, 
        handleAboutMeChange })
    {
    return (
        <div className="cv-editor">
            <div className="personal-info-section">
                <PersonalInfo 
                    personalInfo={personalInfo} 
                    handlePersonalInfoChange={handlePersonalInfoChange}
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
                    handleAboutMeChange={handleAboutMeChange}
                />
            </div>
        </div>
    )
}