import { useState } from "react"
import CVEditor from "./components/CVEditor.jsx";
import CVPreview from "./components/CVPreview.jsx"

export default function App(){
  // Personal Information Section
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "Billy",
    lastName: "Bob",
    phoneNumber: "676-767-6767",
    email: "BillyBob67@aol.com",
    address: "6767 Osmanthus Blvd"
  })

  function handlePersonalInfoChange(field, value){
    setPersonalInfo((previousInfo) => ({
      ...previousInfo,
      [field]: value
    }));
  }


  // Education Experience Section
  const [educationInfo, setEducationInfo] = useState([]);

  function handleAddEducation(){
    setEducationInfo();
  }

  function handleDeleteEducation(){
    setEducationInfo();
  }

  
  // Work Experience Section
  const [workInfo, setWorkInfo] = useState([]);

  function handleAddWorkExperience(){
    setWorkInfo();
  }

  function handleDeleteWorkExperience(){
    setWorkInfo();
  }
  

  // About Me Section
  const [aboutMe, setAboutMe] = useState("hello");

  function handleAboutMeChange(event){
    setAboutMe(event.target.value);
  }


 
  return (
    <>
      <header className="header">
        <h1>CV Builder</h1>
        <button>
          Download PDF
        </button>
      </header>
      <div className="main-container">
        <CVEditor 
          personalInfo={personalInfo} 
          educationInfo={educationInfo}
          workInfo={workInfo}
          aboutMe={aboutMe}
          handlePersonalInfoChange={handlePersonalInfoChange}
          onChangeEducation={handleAddEducation}
          onDeleteEducation={handleDeleteEducation}
          onChangeWork={handleAddWorkExperience}
          onDeleteWork={handleDeleteWorkExperience}
          handleAboutMeChange={handleAboutMeChange}
        />
        
        <CVPreview 
          personalInfo={personalInfo}
          educationInfo={educationInfo}
          workInfo={workInfo}
          aboutMe={aboutMe}
        />
      </div>
    </>
  )
}
