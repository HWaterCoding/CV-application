export default function PersonalInfo({ personalInfo, onPersonalInfoChange }) {
  return (
    <section className="personal-info">
      <div>
        <label htmlFor="firstName">First Name:</label>
        <input
          type="text"
          id="firstName"
          placeholder="Billy"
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
          placeholder="Joel"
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
          placeholder="444-420-6767"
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
          placeholder="realemail@address.com"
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
          placeholder="123 Fake Street"
          value={personalInfo.address}
          onChange={(event) =>
            onPersonalInfoChange("address", event.target.value)
          }
        />
      </div>
    </section>
  );
}
