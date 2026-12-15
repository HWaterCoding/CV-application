import { useState } from "react"
import CVEditor from "./components/CVEditor.jsx";
import CVPreview from "./components/CVPreview.jsx"

export default function App(){

  // PERSONAL INFORMATION SECTION
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    address: ""
  })

  function handlePersonalInfoChange(field, value){
    setPersonalInfo((previousInfo) => ({
      ...previousInfo,
      [field]: value
    }));
  }





  // EDUCATION EXPERIENCE SECTION
  const [educationInfo, setEducationInfo] = useState([]);

  function handleChangeEducationInfo(field, value, id){
    setEducationInfo((previousInfo) => 
      previousInfo.map(entry => 
        entry.id === id ? {...entry, [field]: value} : entry
      )
    );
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

  





  // WORK EXPERIENCE SECTION
  const [workInfo, setWorkInfo] = useState([]);

  function handleChangeWorkInfo(field, value, id){
    setWorkInfo((previousInfo) => 
      previousInfo.map(entry => 
        entry.id === id ? {...entry, [field]: value} : entry
      )
    );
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
  





  // ABOUT ME SECTION
  const [aboutMe, setAboutMe] = useState("");

  function handleAboutMeChange(value){
    setAboutMe(value);
  }





 
  return (
    <div className="page-container">
      <header className="header">
        <h1>CV Builder</h1>
        {/* add onClick listener to initiate PDF file download */}
        <button>
          Download PDF
        </button>
      </header>

      <div className="main-section">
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
    </div>
  )
}



// Things to do:

// use similar dark/glossy/glassy look from battle ship (reference Battleship Project)
// Add layout for work experience and education sections in preview
// Make the preview a strict size and make it sticky so it stays as you scroll the length of the editor


// Extra fun:
// Look into how to make the Download PDF button work so someone can save a copy of their CV
// 