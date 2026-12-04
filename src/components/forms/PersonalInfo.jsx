export default function PersonalInfo({ personalInfo, handlePersonalInfoChange }){
    return (
        <section className="personal-info">
            <h2>Personal Information</h2>
            <form>
                <fieldset>
                    <div>
                        <label htmlFor="firstName">First Name:</label>
                        <input 
                            type="text" 
                            id="firstName"
                            value={personalInfo.firstName}
                            onChange={(event) =>
                                handlePersonalInfoChange("firstName", event.target.value)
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
                                handlePersonalInfoChange("lastName", event.target.value)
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
                                handlePersonalInfoChange("phoneNumber", event.target.value)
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
                                handlePersonalInfoChange("email", event.target.value)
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
                                handlePersonalInfoChange("address", event.target.value)
                            }
                        />
                    </div>
                </fieldset>
            </form>
        </section>
    )
}