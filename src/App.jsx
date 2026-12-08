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

  function handleChangeEducationInfo(){
    setEducationInfo();
  }

  function handleAddEducationInfo(){
    setEducationInfo();
  }

  function handleDeleteEducationInfo(){
    setEducationInfo();
  }

  
  // Work Experience Section
  const [workInfo, setWorkInfo] = useState([]);

  function handleChangeWorkInfo(){
    setWorkInfo();
  }

  function handleAddWorkInfo(){
    setWorkInfo();
  }

  function handleDeleteWorkInfo(){
    setWorkInfo();
  }
  

  // About Me Section
  const [aboutMe, setAboutMe] = useState("hello");

  function handleAboutMeChange(value){
    setAboutMe(value);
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
          onPersonalInfoChange={handlePersonalInfoChange}
          onChangeEducation={handleAddEducationInfo}
          onDeleteEducation={handleDeleteEducationInfo}
          onChangeWork={handleAddWorkInfo}
          onDeleteWork={handleDeleteWorkInfo}
          onAboutMeChange={handleAboutMeChange}
        />
        
        <CVPreview 
          personalInfo={personalInfo}
          educationInfo={educationInfo}
          workInfo={workInfo}
          aboutMe={aboutMe}
        />
      </div>
      
      <footer className="footer">
        <h2>placeholder footer</h2>
      </footer>
    </>
  )
}


// CSS to change:
// change text-color of all inputs
// style all forms/input areas the same as personal-info section
// style the preview as if it were a print-preview type of section
// use similar dark/glossy/glassy look from battle ship?
// 