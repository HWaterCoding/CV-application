import { useState } from "react"
import CVEditor from "./components/CVEditor.jsx";
import CVPreview from "./components/CVPreview.jsx"

export default function App(){
  // Create state variables for all inputs


  const [personalInfo, setPersonalInfo] = useState({
    firstName: "Billy",
    lastName: "Bob",
    phoneNumber: "676-767-6767",
    email: "BillyBob67@aol.com",
    address: "6767 Osmanthus Blvd"
  })

  function handlePersonalInfoChange(){
    setPersonalInfo();
  }


  const [educationInfo, setEducationInfo] = useState([]);

  function handleAddEducation(){
    setEducationInfo();
  }

  
  const [workInfo, setWorkInfo] = useState([]);

  function handleAddWorkExperience(){
    setWorkInfo();
  }
  

  const [aboutMe, setAboutMe] = useState("");

  function handleAboutMe(){
    setAboutMe();
  }



 
  return (
    <>
      <CVEditor 
        personalInfo={personalInfo} 
        educationInfo={educationInfo}
        workInfo={workInfo}
        aboutMe={aboutMe}
      />
      {/* cvpreview component */}
    </>
  )
}




// To-Do:
// Work first on how we're going to pass the workExperience into the WorkEntry component
// Secondly, work on getting the onChange() listeners attached to the personalInfo section
