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
                            // onChange={event}
                        />
                    </div>
                    <div>
                        <label htmlFor="phoneNumber">Phone Number:</label>
                        <input 
                            type="tel" 
                            id="phoneNumber"
                            value={personalInfo.phoneNumber}
                            // onChange={event}
                        />
                    </div>
                    <div>
                        <label htmlFor="email">E-Mail Address:</label>
                        <input 
                            type="email" 
                            id="email"
                            value={personalInfo.email}
                            // onChange={event}
                        />
                    </div>
                    <div>
                        <label htmlFor="address">Address:</label>
                        <input 
                            type="text" 
                            id="address"
                            value={personalInfo.address}
                            // onChange={event}
                        />
                    </div>
                </fieldset>
            </form>
        </section>
    )
}