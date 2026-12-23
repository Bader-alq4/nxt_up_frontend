import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import '../../css_files/CircuitTeams.css';

const tickerItems = [
  'UNCLE DREW CIRCUIT',
  'CINCINNATI',
  'DALLAS',
  'LAS VEGAS',
  'MADE HOOPS',
  'NEXT UP HOOPS',
  '15U & 17U BOYS & GIRLS',
  'DEBUT SEASON 2027',
];

const teams = [
  {
    number: '01',
    name: '15U Boys',
    tag: 'Junior High',
    description: [
      'A competitive development environment for junior high athletes ready to take on a more demanding level of preparation and competition.',
      'The focus will be on building strong individual foundations, developing team concepts, and preparing athletes to compete against established programs on a larger stage.',
    ],
  },
  {
    number: '02',
    name: '17U Boys',
    tag: 'High School',
    description: [
      'A competitive environment for high school athletes looking to challenge themselves against strong competition and continue developing their game.',
      'The program will emphasize advanced skill development, team execution, basketball IQ, and preparation for the demands of higher-level competition.',
    ],
  },
  {
    number: '03',
    name: '15U Girls',
    tag: 'Junior High',
    description: [
      'A competitive development environment for junior high athletes ready to take on a more demanding level of preparation and competition.',
      'The focus will be on building strong individual foundations, developing team concepts, and preparing athletes to compete against established programs on a larger stage.',
    ],
  },
  {
    number: '04',
    name: '17U Girls',
    tag: 'High School',
    description: [
      'A competitive environment for high school athletes looking to challenge themselves against strong competition and continue developing their game.',
      'The program will emphasize advanced skill development, team execution, basketball IQ, and preparation for the demands of higher-level competition.',
    ],
  },
];

const circuitStops = [
  { number: '01', city: 'Cincinnati, Ohio', date: 'April 16–18, 2027' },
  { number: '02', city: 'Dallas, Texas', date: 'May 14–16, 2027' },
  { number: '03', city: 'Las Vegas, Nevada', date: 'July 9–11, 2027' },
];

const gearItems = [
  'Deuce Brand Game Jersey',
  'Deuce Brand Game Shorts',
  'Deuce Brand Performance Top',
  'Deuce Brand Game Socks',
  'ANTA Basketball Shoes',
];

const trainingGroups = [
  {
    heading: 'Individual Development',
    items: [
      'Ball-handling and decision-making',
      'Shooting consistency and shot preparation',
      'Finishing and scoring around the basket',
      'Footwork, balance, and movement',
      'Offensive skill development',
      'Individual defensive technique',
    ],
  },
  {
    heading: 'Team Development',
    items: [
      'Offensive structure and spacing',
      'Defensive principles and rotations',
      'Transition offence and defence',
      'Communication and team responsibilities',
      'Reading and reacting to game situations',
      'Playing with pace and purpose',
    ],
  },
  {
    heading: 'Competitive Application',
    items: [
      'Regular live scrimmaging',
      'Situational basketball',
      'Game preparation and execution',
      'Decision-making under pressure',
      'Team concepts against live competition',
      'Feedback and areas for continued improvement',
    ],
  },
];

const experienceItems = [
  'Three structured team practices per week',
  'Regular live scrimmaging',
  'Individual skill development',
  'Team development and competitive preparation',
  'Registration for all three Uncle Drew Circuit stops',
  'Registration for one additional MADE Hoops tournament',
  'Official Uncle Drew player gear package',
  'Coaching, mentorship, and performance feedback',
  'Next Up Hoops team experience and media coverage',
];

const travelGroups = [
  {
    heading: 'Travel Coordination',
    items: [
      'Team flight arrangements',
      'Athlete hotel accommodations',
      'Ground transportation and airport transfers',
      'Transportation between hotels and tournament venues',
      'Team travel schedules and event logistics',
    ],
  },
  {
    heading: 'Families Are Responsible For',
    items: [
      'Round-trip flights',
      'Hotel accommodation',
      'Ground transportation and airport transfers',
      'Transportation between the hotel and tournament venues',
      'Meals and personal spending',
    ],
  },
  {
    heading: 'Athlete Supervision',
    items: [
      'Airport arrivals, departures, and team travel',
      'Hotel check-in and team accommodation arrangements',
      'Team transportation and movement between venues',
      'Tournament participation and scheduled team activities',
      'Team meetings, schedules, and group responsibilities',
    ],
  },
];

const expectations = [
  'Consistent attendance and punctuality',
  'Strong work ethic and coachability',
  'Accountability to teammates and coaching staff',
  'Respect for coaches, teammates, opponents, and officials',
  'Commitment to individual improvement',
  'Preparation and recovery between practices and events',
  'Professional conduct while representing Next Up Hoops',
];

export default function CircuitTeams() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="circuit-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* ================= HERO ================= */}
      <header className="circuit-hero">
        <div className="circuit-hero-inner">
          <p className="circuit-eyebrow">Elite Pathway · Debut Season</p>
          <h1 className="circuit-title">
            <span>2027</span>
            <span className="circuit-title-outline">Circuit Teams</span>
          </h1>

          <p className="circuit-hero-lead">
            A higher level of preparation. A bigger stage of competition. In 2027, Next
            Up Hoops is introducing its first dedicated circuit teams for athletes ready
            to take their development and competition to another level.
          </p>

          <div className="circuit-hero-meta">
            <div>
              <span className="circuit-meta-label">Season</span>
              <span>Mid-March – July 2027</span>
            </div>
            <div>
              <span className="circuit-meta-label">Age Groups</span>
              <span>15U &amp; 17U Boys &amp; Girls</span>
            </div>
            <div>
              <span className="circuit-meta-label">Program Fee</span>
              <span>$2,095</span>
            </div>
          </div>
        </div>

        <div className="circuit-hero-photo">
          <div className="circuit-hero-photo-frame">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_900/v1797910188/circuit_gqetbw.jpg"
              alt="Next Up Hoops athlete competing"
              loading="eager"
            />
            <div className="circuit-hero-photo-overlay" />
            <div className="circuit-hero-tag">Next Up Hoops · 2027</div>
          </div>
        </div>
      </header>

      {/* ================= TICKER ================= */}
      <div className="circuit-ticker" aria-hidden="true">
        <div className="circuit-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i}>{item} ·</span>
          ))}
        </div>
      </div>

      {/* ================= STATEMENT ================= */}
      <section className="circuit-statement">
        <p className="circuit-statement-eyebrow">Not A Tournament-Only Program</p>
        <p className="circuit-statement-text">
          The foundation of the season is the work put in between events. Athletes will
          train three times per week, develop within a competitive team environment, and
          prepare for four US tournament events throughout the spring and summer.
        </p>
      </section>

      {/* ================= 01 THE TEAMS ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">01</span>
          <h2>The Teams</h2>
        </div>
        <div className="circuit-section-body">
          <p>
            Beginning in mid-March, our 15U and 17U boys and girls teams will follow a
            structured season built around consistent training, live scrimmaging, team
            preparation, and competition against high-level programs across the United
            States. The goal is to build teams that are prepared to compete, understand
            what is expected of them, and represent Next Up Hoops at a high level.
          </p>

          <div className="circuit-ledger">
            {teams.map((team) => (
              <div className="circuit-row" key={team.number}>
                <span className="circuit-row-num">{team.number}</span>
                <div>
                  <span className="circuit-row-tag">{team.tag}</span>
                  <h3>{team.name}</h3>
                  {team.description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="circuit-note">
            Depending on athlete interest and demand, additional opportunities at the
            16U level may also be considered.
          </p>
        </div>
      </section>

      {/* ================= 02 THE 2027 SEASON ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">02</span>
          <h2>The 2027 Season</h2>
        </div>
        <div className="circuit-section-body">
          <dl className="circuit-info-rows">
            <div className="circuit-info-row">
              <dt>Season</dt>
              <dd>Mid-March through July 2027</dd>
            </div>
            <div className="circuit-info-row">
              <dt>Training</dt>
              <dd>Three practices per week</dd>
            </div>
            <div className="circuit-info-row">
              <dt>Competition</dt>
              <dd>Four US tournament events</dd>
            </div>
            <div className="circuit-info-row">
              <dt>Circuit</dt>
              <dd>All three scheduled Uncle Drew Circuit stops, plus one MADE Hoops tournament</dd>
            </div>
            <div className="circuit-info-row">
              <dt>Final Scheduled Event</dt>
              <dd>Las Vegas, Nevada · July 9–11, 2027</dd>
            </div>
          </dl>

          <p>
            The season will be structured around consistent training and preparation
            leading into each tournament. Practices will remain a central part of the
            program throughout the season, with regular opportunities for live
            scrimmaging and competitive application.
          </p>
        </div>
      </section>

      {/* ================= 03 THE COMPETITION SCHEDULE ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">03</span>
          <h2>The Competition Schedule</h2>
        </div>
        <div className="circuit-section-body">
          <p>
            The Uncle Drew Circuit, founded by NBA champion Kyrie Irving, provides a
            platform for teams to compete against programs from across the United
            States. Our teams will participate in all three scheduled 2027 circuit
            stops.
          </p>

          <div className="circuit-stops">
            {circuitStops.map((stop) => (
              <div className="circuit-stop" key={stop.number}>
                <span className="circuit-stop-num">{stop.number}</span>
                <span className="circuit-stop-city">{stop.city}</span>
                <span className="circuit-stop-date">{stop.date}</span>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '2rem' }}>
            In addition to the three Uncle Drew Circuit stops, our teams will compete in
            one additional MADE Hoops tournament. This provides another opportunity to
            test the work being done throughout the season against a different field of
            competition. The specific event, date, and location will be communicated
            once finalized.
          </p>

          <p className="circuit-note">
            Tournament dates, locations, and event details are subject to change based
            on organizer announcements.
          </p>
        </div>
      </section>

      {/* ================= 04 GEAR PACKAGE (dark) ================= */}
      <div className="circuit-dark">
        <div className="circuit-dark-inner">
          <div className="circuit-dark-head">
            <span className="circuit-num">04</span>
            <h2>The Uncle Drew Player Gear Package</h2>
            <p className="circuit-dark-lead">
              Athletes participating in the Uncle Drew Circuit will receive the official
              player gear package associated with the event.
            </p>
          </div>

          <div className="circuit-chips">
            {gearItems.map((item) => (
              <span className="circuit-chip" key={item}>
                {item}
              </span>
            ))}
          </div>

          <p className="circuit-dark-note">
            Sizing, collection, and distribution details will be communicated before the
            season.
          </p>
        </div>
      </div>

      {/* ================= 05 TRAINING & DEVELOPMENT ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">05</span>
          <h2>Training &amp; Development</h2>
        </div>
        <div className="circuit-section-body">
          <p>
            Three practices. Every week. All season. The foundation of our circuit teams
            is the work that happens between tournaments. Beginning in mid-March,
            athletes will participate in three structured practices per week, designed
            to develop individual ability while building the chemistry, understanding,
            and execution required to compete as a team.
          </p>

          <div className="circuit-training-grid">
            {trainingGroups.map((group) => (
              <div className="circuit-training-block" key={group.heading}>
                <h3>{group.heading}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="circuit-note">
            Practices will be purposeful and competitive. Athletes are expected to
            approach training with the same level of commitment they bring to tournament
            weekends.
          </p>
        </div>
      </section>

      {/* ================= 06 THE COMPLETE EXPERIENCE ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">06</span>
          <h2>The Complete Team Experience</h2>
        </div>
        <div className="circuit-section-body">
          <p>The 2027 Circuit Teams program includes:</p>
          <ul className="circuit-checklist">
            {experienceItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: '1.75rem' }}>
            The program is designed to provide athletes with a consistent development
            environment and meaningful opportunities to compete throughout the season.
          </p>
        </div>
      </section>

      {/* ================= 07 PROGRAM FEE & PAYMENT ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">07</span>
          <h2>Program Fee &amp; Payment</h2>
        </div>
        <div className="circuit-section-body">
          <div className="circuit-fee-panel">
            <p className="circuit-fee-label">Per Athlete</p>
            <p className="circuit-fee-amount">
              $2,095 <span>CAD</span>
            </p>
            <table className="circuit-fee-table">
              <tbody>
                <tr>
                  <td>Deposit due upon registration (50%)</td>
                  <td>$1,047.50</td>
                </tr>
                <tr>
                  <td>Remaining balance (arranged schedule)</td>
                  <td>$1,047.50</td>
                </tr>
              </tbody>
            </table>
            <p className="circuit-fee-note">
              The program fee covers the training, competition, coaching, and player
              gear outlined on this page — including all four tournament registrations,
              three weekly practices, regular live scrimmaging, and the official Uncle
              Drew player gear package. Families who require a different payment
              structure are encouraged to contact Next Up Hoops to discuss available
              arrangements.
            </p>
          </div>

          <p className="circuit-note">
            Please note: flights, accommodation, ground transportation, and personal
            expenses are not included in the program fee.
          </p>
        </div>
      </section>

      {/* ================= 08 TRAVEL & SUPERVISION ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">08</span>
          <h2>US Travel, Coordination &amp; Athlete Supervision</h2>
        </div>
        <div className="circuit-section-body">
          <p>
            Travel to the United States is an important part of the 2027 circuit
            experience. Next Up Hoops will coordinate team travel arrangements and
            provide staff supervision throughout scheduled tournament trips. Families
            will receive travel itineraries, estimated expenses, and payment deadlines
            ahead of each event.
          </p>

          <div className="circuit-travel-grid">
            {travelGroups.map((group) => (
              <div className="circuit-travel-block" key={group.heading}>
                <h3>{group.heading}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '2rem' }}>
            Travel expenses are separate from the program fee and will be charged at
            cost, with no additional markup from Next Up Hoops. Parents or family
            members travelling separately are responsible for their own flights,
            accommodation, transportation, meals, and personal expenses.
          </p>
          <p>
            Athletes will be expected to follow staff instructions, respect team rules,
            and maintain appropriate conduct throughout the trip. Athlete safety,
            accountability, and team responsibility remain priorities throughout the
            circuit season.
          </p>
        </div>
      </section>

      {/* ================= 09 EXPECTATIONS & COMMITMENT ================= */}
      <section className="circuit-section">
        <div className="circuit-section-head">
          <span className="circuit-num">09</span>
          <h2>Expectations &amp; Commitment</h2>
        </div>
        <div className="circuit-section-body">
          <p>
            Being part of a Next Up Hoops circuit team comes with a commitment that
            extends beyond tournament weekends. The standard established in practice
            must carry over into competition, travel, and everyday team
            responsibilities.
          </p>
          <ul className="circuit-checklist">
            {expectations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= CLOSER ================= */}
      <div className="circuit-closer">
        <div className="circuit-closer-inner">
          <p className="circuit-closer-eyebrow">A New Opportunity For Next Up</p>
          <h2>Three practices each week. Regular live competition.</h2>
          <p>
            Four tournament events. One standard throughout. We are building an
            environment where athletes are challenged to improve, learn how to compete,
            and take responsibility for their development.
          </p>
          <a
            className="circuit-cta-btn"
            href="mailto:info@nextuphoops.ca?subject=2027%20Circuit%20Teams%20Inquiry"
          >
            Inquire About Circuit Teams
          </a>
          <p className="circuit-closer-tagline">What's Next Is Earned.</p>
        </div>
      </div>

      <a href="/ClubTeams" className="circuit-back-link">
        ← Back to Club Teams
      </a>
    </motion.div>
  );
}
