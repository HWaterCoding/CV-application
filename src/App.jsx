import { useState, useRef, useEffect } from "react";
import html2pdf from "html2pdf.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

import CVEditor from "./components/CVEditor.jsx";
import CVPreview from "./components/CVPreview.jsx";


function loadCVData() {
  try {
    const savedCV = localStorage.getItem("cvData");

    if (savedCV === null) {
      return null;
    }

    return JSON.parse(savedCV);
  } catch (error) {
    console.error("Failed to load CV data:", error);
    return null;
  }
}


export default function App() {
  // Saved CV info
  const [initialCV] = useState(loadCVData);
  
  // STATE
  const [personalInfo, setPersonalInfo] = useState(
    initialCV?.personalInfo ?? {
      firstName: "Billy",
      lastName: "Bob",
      phoneNumber: "676-767-6767",
      email: "BillyBob67@aol.com",
      address: "6767 Osmanthus Blvd",
    }
  );

  const [educationInfo, setEducationInfo] = useState(
    initialCV?.educationInfo ?? []
  );

  const [workInfo, setWorkInfo] = useState(
    initialCV?.workInfo ?? []
  );

  const [aboutMe, setAboutMe] = useState(
    initialCV?.aboutMe ?? ""
  );

  // Effect for writing to localStorage
  useEffect(() => {
    const cvData = {
      personalInfo,
      educationInfo,
      workInfo,
      aboutMe,
    };

    try {
      localStorage.setItem("cvData", JSON.stringify(cvData));
    } catch (error) {
      console.error("Failed to save CV data:", error);
    }
  }, [personalInfo, educationInfo, workInfo, aboutMe]);



  // PERSONAL INFORMATION SECTION
  function handlePersonalInfoChange(field, value) {
    setPersonalInfo((previousInfo) => ({
      ...previousInfo,
      [field]: value,
    }));
  }

  
  // EDUCATION EXPERIENCE SECTION
  // Handle the changing of the input value
  function handleChangeEducationInfo(field, value, id) {
    setEducationInfo((previousInfo) =>
      previousInfo.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    );
  }

  // Create a new object for educationInfo and add it to state
  function handleAddEducationInfo() {
    const newEntry = {
      id: crypto.randomUUID(),
      programTitle: "",
      instituteName: "",
      enrollmentDate: "",
      graduationDate: "",
    };

    setEducationInfo((previousInfo) => [...previousInfo, newEntry]);
  }

  // Filter through educationInfo and remove the matching ID
  function handleDeleteEducationInfo(id) {
    setEducationInfo((previousInfo) =>
      previousInfo.filter((entry) => entry.id !== id),
    );
  }


  // WORK EXPERIENCE SECTION
  // Handle the changing of work experience input values
  function handleChangeWorkInfo(field, value, id) {
    setWorkInfo((previousInfo) =>
      previousInfo.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    );
  }

  // Create a new object for workInfo and add it to state
  function handleAddWorkInfo() {
    const newEntry = {
      id: crypto.randomUUID(),
      position: "",
      companyName: "",
      responsibilities: "",
      startDate: "",
      endDate: "",
    };

    setWorkInfo((previousInfo) => [...previousInfo, newEntry]);
  }

  // Find the correlating object and filter it out by it's ID (use cryptoUUID)
  function handleDeleteWorkInfo(id) {
    setWorkInfo((previousInfo) =>
      previousInfo.filter((entry) => entry.id !== id),
    );
  }

  // ABOUT ME SECTION
  function handleAboutMeChange(value) {
    setAboutMe(value);
  }

  // Downloadable PDF file
  const cvRef = useRef(null);

  function handleDownloadPDF() {
    const element = cvRef.current;

    if (!element) return;

    const options = {
      margin: 10,
      filename: "my-cv.pdf",
      image: {
        type: "jpeg",
        quality: 0.98,
      },
      html2canvas: {
        scale: 2,

        onclone: (clonedDocument) => {
          const previews = clonedDocument.querySelectorAll(".cv-preview");

          previews.forEach((preview) => {
            preview.classList.add("pdf-export");
          });
        },
      },
      jsPDF: {
        unit: "mm",
        format: "letter",
        orientation: "portrait",
      },
    };

    html2pdf().set(options).from(element).save();
  }

  return (
    <div className="page-container">
      <header className="header">
        <h1>CV Builder</h1>
        <button
          type="button"
          onClick={handleDownloadPDF}
          className="download-pdf-btn"
        >
          <FontAwesomeIcon icon={faDownload} className="download-icon" />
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
          cvRef={cvRef}
          personalInfo={personalInfo}
          educationInfo={educationInfo}
          workInfo={workInfo}
          aboutMe={aboutMe}
        />
      </div>

      <footer className="footer">
        <h4 className="copyright">
          Copyright &copy; HWaterCoding
          <a
            href="https://github.com/HWaterCoding"
            target="_blank"
            aria-label="GitHub profile"
          >
            <FontAwesomeIcon icon={faGithub} className="github-icon" />
          </a>
        </h4>
      </footer>
    </div>
  );
}