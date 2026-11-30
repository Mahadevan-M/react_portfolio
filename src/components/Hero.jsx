function Hero() {

    const name = "Mahadevan M";
    const role = "Python Full Stack Developer";
    const description = "I am a Computer Science graduate passionate about building responsive web applications using modern technologies.";

    return (
        <section className="hero" id="home">
            <p>Hi, I'm</p>
            <h1>{name}</h1>
            <h2>{role}</h2>
            <p>{description}</p>

            <button>View Projects</button>
            <button>Download Resume</button>
        </section>
    );
}

export default Hero;