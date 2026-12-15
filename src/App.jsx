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
   
    // const objToChange = educationInfo.find(entry =>
    //   entry.id === id
    // )

    // setEducationInfo((previousInfo) => 
    //   [
    //     ...previousInfo, 
    //     ...objToChange,
    //     [field] = value
    //   ]
    // );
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

  function handleChangeWorkInfo(field, value){

    //find and store the correct object via the attached ID

    setWorkInfo((previousInfo) => 
      [...previousInfo, 
        // object.field = value
      ]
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


// JSX to change:
// Need to correctly pass the ID of the object to delete in onDeleteEducation/onDeleteWork
// Write the handleChangeEducationInfo() function 
// Pass through the corresponding object ID so we can update the correct object in the array?
// Do the same for handleChangeWorkInfo()


// CSS to change:
// change text-color of all inputs
// style all forms/input areas the same as personal-info section
// style the preview as if it were a print-preview type of section
// use similar dark/glossy/glassy look from battle ship?
// 