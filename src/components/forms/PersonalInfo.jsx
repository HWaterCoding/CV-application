export default function PersonalInfo(){
    // full name, email, phone number, etc...
    //state variables?

    return (
        <section className="personal-info">
            <h2>Personal Information</h2>
            <form>
                <fieldset>
                    <div>
                        <label htmlFor="first-name">First Name:</label>
                        <input type="text" id="first-name"/>
                    </div>
                    <div>
                        <label htmlFor="last-name">Last Name:</label>
                        <input type="text" id="last-name"/>
                    </div>
                    <div>
                        <label htmlFor="phone-number">Phone Number:</label>
                        <input type="tel" id="phone-number"/>
                    </div>
                    <div>
                        <label htmlFor="e-mail">E-Mail Address:</label>
                        <input type="e-mail" id="e-mail"/>
                    </div>
                </fieldset>
            </form>
        </section>
    )
}