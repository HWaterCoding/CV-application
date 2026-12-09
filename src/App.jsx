import { useState } from "react"
import CVEditor from "./components/CVEditor.jsx";
import CVPreview from "./components/CVPreview.jsx"

export default function App(){
  // Personal Information Section
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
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

  function handleChangeEducationInfo(field, input){
    setEducationInfo();
  }

  // Create a new object for educationInfo and add it to state
  function handleAddEducationInfo(){
    const newEntry = {
      id: crypto.randomUUID(),
      programTitle: "",
      instituteName: "",
      enrollmentDate: "",
      graduationDate: "",
    }
    
    setEducationInfo((previousInfo) =>
      [...previousInfo, newEntry]
    );
  }

  // Filter through educationInfo and remove the matching ID
  function handleDeleteEducationInfo(id){
    setEducationInfo((previousInfo) =>
      previousInfo.filter(entry => entry.id !== id)
    );
  }

  
  // Work Experience Section
  const [workInfo, setWorkInfo] = useState([]);

  function handleChangeWorkInfo(field, value){
    setWorkInfo((previousInfo) => ({
      ...previousInfo,
    }));
  }

  // Create a new object for workInfo and add it to state
  function handleAddWorkInfo(){
    const newEntry = {
      id: crypto.randomUUID(),
      position: "",
      companyName: "",
      responsibilities: "",
      startDate: "",
      endDate: "",
    }
    
    setWorkInfo((previousInfo) =>
      [...previousInfo, newEntry]
    );
  }

  // Find the correlating object and filter it out by it's ID (use cryptoUUID)
  function handleDeleteWorkInfo(id){
    setWorkInfo((previousInfo) =>
      previousInfo.filter(entry => entry.id !== id)
    );
  }
  

  // About Me Section
  const [aboutMe, setAboutMe] = useState("");

  function handleAboutMeChange(value){
    setAboutMe(value);
  }


 
  return (
    <>
      <header className="header">
        <h1>CV Builder</h1>
        {/* add onClick listener to initiate PDF file download */}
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

          onChangeEducation={handleChangeEducationInfo}
          onAddEducation={handleAddEducationInfo}
          onDeleteEducation={handleDeleteEducationInfo}
          
          onChangeWork={handleChangeWorkInfo}
          onAddWork={handleAddWorkInfo}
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