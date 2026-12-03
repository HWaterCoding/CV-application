export default function PersonalInfo({ personalInfo, onChange }){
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
                            value={PersonalInfo.firstName}
                            // onChange={event}
                        />
                    </div>
                    <div>
                        <label htmlFor="lastName">Last Name:</label>
                        <input type="text" id="lastName"/>
                    </div>
                    <div>
                        <label htmlFor="phoneNumber">Phone Number:</label>
                        <input type="tel" id="phoneNumber"/>
                    </div>
                    <div>
                        <label htmlFor="eMail">E-Mail Address:</label>
                        <input type="email" id="eMail"/>
                    </div>
                </fieldset>
            </form>
        </section>
    )
}