import { useState } from "react"

export default function App(){
  
  // Create state variables for all inputs
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "Billy",
    lastName: "Bob",
    phoneNumber: "676-767-6767",
    email: "BillyBob67@aol.com",
    address: "6767 Osmanthus Blvd"
  })

  const [workExperience, setWorkExperience] = useState([]);
  
  const [education, setEducation] = useState([]);

  const [aboutMe, setAboutMe] = useState("");


  return (
    <> 
    </>
  )
}