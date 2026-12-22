import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../../css_files/TryoutInformation.css';

const REGISTRATION_URL = 'https://registration.teamsnap.com/form/92081';

export default function SpringTryouts() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="tryout-info-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="tryout-wrapper">

        {/* ================= HERO ================= */}
        <header className="tryout-hero">
          <div className="hero-content">
            <span className="tryout-date">Spring / Summer 2027 Tryouts</span>
            <h1>The Future Is Here.</h1>
            <p className="hero-subtitle" style={{ color: '#111' }}>
              Open to girls and boys in the U13&ndash;U18 age groups. Every athlete is evaluated
              through the same Next Up Hoops tryout process, with an emphasis on ability,
              potential, attitude, and willingness to learn.
            </p>
            <a
              className="hero-register-btn"
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-register-cta
            >
              Register Now
            </a>
          </div>

          <div className="hero-images-layout">
            <img
              src="/bigfoot-hero.jpg"
              alt="Next Up Hoops athletes at Bigfoot Hoops tournament"
              className="hero-img-1"
              loading="eager"
              fetchpriority="high"
            />
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_700/v1767639418/girls-bench_pdshhj.jpg"
              alt="Next Up Hoops training session"
              className="hero-img-2"
              loading="eager"
            />
          </div>
        </header>

        {/* ================= QUICK NAV ================= */}
        <nav className="tryout-quick-nav">
          <a href="#schedule">Schedule</a>
          <a href="#registration">Registration</a>
          <a href="#criteria">What We Look For</a>
          <a href="#whats-next">What's Next</a>
        </nav>

        {/* ================= INTRO ================= */}
        <section className="intro-section">
          <div className="intro-content">
            <span className="section-eyebrow">Overview</span>
            <p>
              As Next Up Hoops enters its fourth year of operations, we continue to raise our
              expectations for player development, competition, and the standard of our
              program. The Spring / Summer 2027 season is an opportunity for athletes to become
              part of what we are building.
            </p>
            <p>
              We are looking for players who want to improve, compete, be coached, and
              contribute to something bigger than themselves. All Spring / Summer 2027 teams
              are part of one unified tryout process &mdash; sessions are organized by age
              group, with athletes welcome to attend either scheduled date or both.
            </p>
          </div>
        </section>

        {/* ================= TRYOUT SCHEDULE ================= */}
        <section className="schedule-section" id="schedule">
          <span className="section-eyebrow">Dates & Locations</span>
          <h2>Tryout Schedule</h2>

          <div className="gender-schedule">
            <div className="gender-column boys-column">
              <span className="gender-badge boys">Boys</span>

              <div className="tryout-slot">
                <div className="slot-age">U13&ndash;U15</div>
                <div className="slot-date">January 16 &amp; January 23, 2027</div>
                <div className="slot-time">7:30 PM &ndash; 9:00 PM</div>
                <div className="slot-location">Commonwealth Community Recreation Centre</div>
              </div>

              <div className="tryout-slot">
                <div className="slot-age">U16&ndash;U18</div>
                <div className="slot-date">January 17 &amp; January 24, 2027</div>
                <div className="slot-time">4:00 PM &ndash; 6:00 PM</div>
                <div className="slot-location">Central Lions Recreation Centre</div>
              </div>
            </div>

            <div className="gender-column girls-column">
              <span className="gender-badge girls">Girls</span>

              <div className="tryout-slot">
                <div className="slot-age">U13&ndash;U18</div>
                <div className="slot-date">January 16 &amp; January 23, 2027</div>
                <div className="slot-time">6:00 PM &ndash; 7:30 PM</div>
                <div className="slot-location">Commonwealth Community Recreation Centre</div>
              </div>
            </div>
          </div>

          <p className="arrival-reminder">
            <strong>Attend either session or both</strong> &mdash; athletes are welcome to
            attend either of the two scheduled tryout dates for their age group, or attend
            both. Attending both sessions gives our coaching staff additional opportunities to
            evaluate each athlete, but athletes attending either session receive the same
            consideration during evaluations.
          </p>
        </section>

        {/* ================= REGISTRATION ================= */}
        <section className="intro-section" id="registration">
          <div className="intro-content">
            <span className="section-eyebrow">Registration</span>
            <h2 style={{ marginBottom: '1rem' }}>Register In Advance</h2>
            <div className="fee-box">
              <span className="fee-label">Advance Registration</span>
              <span className="fee-amount">$20</span>
              <span className="fee-note">
                Covers participation in the complete Spring / Summer 2027 tryout process.
                Athletes may attend either scheduled session or both for their age group at no
                additional cost. Please complete registration in advance of attending tryouts.
              </span>
            </div>
            <a
              className="hero-register-btn"
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-register-cta
            >
              Register Now
            </a>
          </div>
        </section>

        {/* ================= WHAT WE LOOK FOR ================= */}
        <section className="eligibility-section" id="criteria">
          <span className="section-eyebrow">What We're Looking For</span>
          <h2>Evaluation Criteria</h2>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            We evaluate more than individual basketball ability. We want to identify athletes
            who have the potential and mindset to contribute to a competitive team environment.
          </p>
          <div className="criteria-grid">
            <span className="criteria-chip">Skills & Fundamentals</span>
            <span className="criteria-chip">Basketball IQ</span>
            <span className="criteria-chip">Competitive Approach</span>
            <span className="criteria-chip">Communication & Team Play</span>
            <span className="criteria-chip">Coachability & Development</span>
            <span className="criteria-chip">Attitude & Accountability</span>
          </div>
        </section>

        {/* ================= WHAT TO BRING ================= */}
        <section className="schedule-section">
          <span className="section-eyebrow">Come Prepared</span>
          <h2>What To Bring</h2>
          <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
            Athletes should arrive ready to participate, with enough time to get ready before
            their scheduled session.
          </p>
          <div className="criteria-grid">
            <span className="criteria-chip">Basketball Shoes</span>
            <span className="criteria-chip">Athletic Clothing</span>
            <span className="criteria-chip">Water Bottle</span>
            <span className="criteria-chip">Basketball, If Available</span>
          </div>
        </section>

        {/* ================= WHAT COMES NEXT ================= */}
        <section className="additional-info" id="whats-next">
          <span className="section-eyebrow">The Next Up Standard</span>
          <p>
            Selected athletes will have the opportunity to join a Next Up Hoops team for the
            Spring / Summer 2027 season &mdash; a program built around consistent development,
            structured practices, competitive tournament opportunities, and a team environment
            that holds athletes to a high standard.
          </p>
          <p>
            Being part of Next Up means more than wearing a uniform. It means committing to
            improvement, representing your teammates, and taking pride in the work required to
            compete. We are not simply looking for players to fill rosters &mdash; we are
            looking for athletes who are ready to develop, compete, and contribute to the
            culture we are continuing to build.
          </p>
          <p style={{ fontWeight: 600, letterSpacing: '0.02em' }}>
            January 2027. The New Standard Is Here.
          </p>
        </section>

        {/* ================= CTA ================= */}
        <section className="cta-section">
          <a
            href={REGISTRATION_URL}
            className="register-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Register for Tryouts
          </a>
          <p className="cta-note">Advance registration is $20 per athlete.</p>
        </section>

      </div>
    </motion.div>
  );
}
