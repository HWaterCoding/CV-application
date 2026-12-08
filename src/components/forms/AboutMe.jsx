export default function AboutMe({ aboutMe, onAboutMeChange }){
    return (
        <section className="about-me">
            <h2>About Me</h2>
            <label htmlFor="aboutMe">
                <h4>Write about your strengths, weaknesses, hobbies, interests, etc...</h4>
            </label>
            <textarea 
                name="about-me" 
                id="aboutMe" 
                rows="15" 
                cols="75"
                placeholder="Write about yourself here..."
                value={aboutMe}
                onChange={(event) =>
                    onAboutMeChange(event.target.value)
                }
            />
        </section>
    )
}