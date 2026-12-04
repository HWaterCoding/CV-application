export default function AboutMe(){
    // create essay section for person to write about strengths, weaknesses, hobbies, etc...
    return (
        <section className="about-me">
            <h2>About Me</h2>
            <label htmlFor="aboutMe">
                <h4>Write about your strengths, weaknesses, hobbies, interests, etc...</h4>
            </label>
            <textarea name="about-me" id="aboutMe" rows="15" cols="75"/>
        </section>
    )
}