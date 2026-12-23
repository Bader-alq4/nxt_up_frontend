import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../../css_files/ClubTeams.css';

export default function ClubTeams() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="program-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="program-container">

        {/* HERO */}
        <section className="program-section">
          <span className="program-eyebrow">Spring 2027</span>
          <h1 style={{ fontSize: '3rem', fontWeight: 600, lineHeight: 1.15, margin: '0 0 1.5rem' }}>
            Setting The New Standard.
          </h1>
          <p className="program-lead">
            As Next Up Hoops enters its fourth year of operations, our Boys and Girls club team
            programs are built to give athletes the structure, coaching, competition, and
            support to take their game further. The Spring/Summer 2027 season is designed
            around purposeful development and meaningful competition, with a four-tournament
            schedule, consistent weekly training, and a complete team experience.
          </p>
          <p className="program-lead">
            Whether you're looking to compete at a high level, continue developing your game,
            or find your place in a team built around growth, our programs are designed to help
            athletes take the next step.
          </p>
          <p style={{ fontWeight: 600, letterSpacing: '0.02em' }}>What's Next Is Earned.</p>
        </section>

        {/* PHOTO STRIP */}
        <section className="program-section">
          <div className="hub-photo-strip">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_700/v1783538782/ovo_uizc32.jpg"
              alt="Next Up Hoops girls game action"
              loading="eager"
              fetchpriority="high"
            />
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_700/v1783538782/mancoach_yfkvxb.jpg"
              alt="Next Up Hoops coach with players"
              loading="eager"
            />
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_700/v1783538782/drib_olzs1h.jpg"
              alt="Next Up Hoops girls game action"
              loading="eager"
            />
          </div>
        </section>

        {/* WHY NEXT UP */}
        <section className="program-section">
          <h2>Why Next Up?</h2>
          <p>
            At Next Up Hoops, our Boys and Girls club team programs combine structured weekly
            training, meaningful competition, experienced coaching, professional media, and a
            positive team environment to create an experience that goes beyond a typical
            basketball program.
          </p>
          <p>
            Every detail is designed to help athletes continue improving while competing at a
            high level throughout the Spring/Summer season.
          </p>
        </section>

        {/* THE NEXT UP DIFFERENCE */}
        <section className="program-section">
          <h2>The Next Up Difference</h2>
          <div className="included-grid">
            <div className="included-item">
              <h3>Structured Weekly Development</h3>
              <p>Continue building your game through consistent team practices focused on individual skill development, basketball IQ, and team concepts.</p>
            </div>
            <div className="included-item">
              <h3>Meaningful Competition</h3>
              <p>Apply what you learn each week through organized scrimmages and tournament competition in a structured game environment.</p>
            </div>
            <div className="included-item">
              <h3>Experienced Coaching</h3>
              <p>Train with coaches committed to helping athletes develop confidence, improve their skills, and reach their full potential.</p>
            </div>
            <div className="included-item">
              <h3>Professional Athlete Experience</h3>
              <p>From premium team apparel and organized programming to clear communication and a development-first culture, every aspect of the program is designed with athletes and families in mind.</p>
            </div>
          </div>
        </section>

        {/* NEXT UP STUDIOS */}
        <section className="program-section">
          <h2>Next Up Studios</h2>
          <p>
            Media has always been an important part of the Next Up Hoops experience. All media
            operations are led by Next Up Studios, our dedicated in-house media team.
          </p>
          <p>Throughout the season, athletes can expect:</p>
          <ul className="simple-list">
            <li>Official Team Media Day</li>
            <li>Team & Individual Photography</li>
            <li>Practice & Game-Day Coverage</li>
            <li>Player Features</li>
            <li>Social Media Content</li>
            <li>Behind-the-Scenes Coverage</li>
          </ul>
          <p>
            Our goal is to showcase every athlete's journey while creating lasting memories
            throughout the season.
          </p>
        </section>

        {/* PROGRAMS */}
        <section className="program-section">
          <h2>Our Programs</h2>
          <div className="hub-cards">
            <Link to="/ClubTeams/Spring-Boys" className="hub-card">
              <h3>Boys Spring / Summer Program</h3>
              <p>Spring 2027 • U13 • U14 • U15 • U16 • U17 • U18</p>
              <p>
                A four-tournament season across Edmonton and Calgary, with consistent weekly
                training and a complete team experience for athletes serious about improving
                and competing.
              </p>
              <span className="hub-card-arrow">View Boys Program →</span>
            </Link>

            <Link to="/ClubTeams/Spring-Girls" className="hub-card">
              <h3>Girls Spring / Summer Program</h3>
              <p>Spring 2027 • U13 • U14 • U15 • U16 • U17 • U18</p>
              <p>
                A four-tournament season across Edmonton, Calgary, and Sylvan Lake, with
                consistent weekly training and a complete team experience in a competitive,
                supportive environment.
              </p>
              <span className="hub-card-arrow">View Girls Program →</span>
            </Link>

            <Link to="/ClubTeams/Circuit-Teams" className="hub-card">
              <h3>2027 Circuit Teams</h3>
              <p>Debut Season • 15U &amp; 17U Boys &amp; Girls</p>
              <p>
                Our first dedicated circuit teams — three weekly practices and four US
                tournament stops, including the Uncle Drew Circuit, for athletes ready to
                compete at a higher level.
              </p>
              <span className="hub-card-arrow">View Circuit Teams →</span>
            </Link>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
