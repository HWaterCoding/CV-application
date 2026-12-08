export default function PersonalInfo({ personalInfo, onPersonalInfoChange }) {
  return (
    <section className="personal-info">
      <h2>Personal Information</h2>
      <div>
        <label htmlFor="firstName">First Name:</label>
        <input
          type="text"
          id="firstName"
          value={personalInfo.firstName}
          onChange={(event) =>
            onPersonalInfoChange("firstName", event.target.value)
          }
        />
      </div>
      <div>
        <label htmlFor="lastName">Last Name:</label>
        <input
          type="text"
          id="lastName"
          value={personalInfo.lastName}
          onChange={(event) =>
            onPersonalInfoChange("lastName", event.target.value)
          }
        />
      </div>
      <div>
        <label htmlFor="phoneNumber">Phone Number:</label>
        <input
          type="tel"
          id="phoneNumber"
          value={personalInfo.phoneNumber}
          onChange={(event) =>
            onPersonalInfoChange("phoneNumber", event.target.value)
          }
        />
      </div>
      <div>
        <label htmlFor="email">E-Mail Address:</label>
        <input
          type="email"
          id="email"
          value={personalInfo.email}
          onChange={(event) =>
            onPersonalInfoChange("email", event.target.value)
          }
        />
      </div>
      <div>
        <label htmlFor="address">Address:</label>
        <input
          type="text"
          id="address"
          value={personalInfo.address}
          onChange={(event) =>
            onPersonalInfoChange("address", event.target.value)
          }
        />
      </div>
    </section>
  );
}
