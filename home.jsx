
import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="hero-section">

            <div className="hero-content">

                <p className="hero-tag">✦ THE FUTURE OF LEARNING</p>

                <h1>
                    MASTER THE ART
                    <br />
                    OF <span>WHAT'S NEXT.</span>
                </h1>

                <p className="hero-description">
                    Build your future with industry-focused programming
                    courses. Learn new skills, explore technology and
                    turn your ambition into expertise.
                </p>

                <div className="hero-buttons">
                    <Link to="/courses" className="gold-btn">
                        EXPLORE COURSES →
                    </Link>

                    <Link to="/login" className="outline-btn">
                        GET STARTED →
                    </Link>
                </div>

                <div className="hero-bottom">
                    <span>✦ Learn</span>
                    <span>✦ Create</span>
                    <span>✦ Achieve</span>
                </div>

            </div>

            <div className="hero-card">
                <p className="card-label">FEATURED PROGRAM</p>

                <h2>TECH</h2>
                <h3>MASTERY</h3>

                <div className="card-line"></div>

                <p className="card-description">
                    Transform your skills with our professional
                    programming courses.
                </p>

                <ul>
                    <li>› HTML & CSS</li>
                    <li>› JavaScript</li>
                    <li>› Practical Learning</li>
                    <li>› Career Development</li>
                </ul>

                <Link to="/courses" className="card-link">
                    DISCOVER MORE →
                </Link>
            </div>

        </section>
    );
}

export default Home;
