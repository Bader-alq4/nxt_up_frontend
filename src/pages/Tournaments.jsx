import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../css_files/Tournaments.css';

const tournamentStandards = [
  {
    title: 'Purposeful Events',
    text: 'We do not want our events to feel thrown together. Every tournament needs a clear reason behind it and a standard people can feel all weekend.',
  },
  {
    title: 'Organized Game Days',
    text: 'Teams should know where to be and what to expect. When the details are handled early, coaches can focus on coaching.',
  },
  {
    title: 'Athlete Recognition',
    text: 'Athletes put a lot into these weekends. We want strong play to be noticed. We want effort and leadership to be noticed too.',
  },
  {
    title: 'Meaningful Championships',
    text: 'The final games should feel different. When a team earns a championship, the moment should feel like it matters.',
  },
];

const tournamentCards = [
  {
    season: 'Fall',
    title: 'Next Up Fall Invitational',
    status: 'October 2-4, 2026',
    text: 'Our first Fall Invitational brings invited programs to Edmonton for a weekend built around strong competition and a real championship atmosphere.',
    to: '/Tournaments/Fall-Invitational',
  },
  {
    season: 'Spring',
    title: 'Next Up Spring Invitational',
    status: 'May 14-16, 2027',
    text: 'A bigger stage and a new standard. Three days, eight divisions, and a Saturday Night All-Star Showcase in Edmonton.',
    to: '/Tournaments/Spring-Invitational',
  },
];

const springTickerItems = [
  '8 Divisions',
  '3 Tournament Days',
  '4 Game Guarantee',
  'Certified Officials',
  'Covered by Next Up Studios',
  'Championship Sunday',
  'Invitation Only',
];

const tickerItems = [
  '4 Game Guarantee',
  'Limited to 50 Teams',
  'Certified Officials',
  'Finals MVP Rings',
  'Saturday Night Showcase',
  'Player of the Game Awards',
  'Covered by Next Up Studios',
];

export default function TournamentsOverview() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="inv-page tourney-overview-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="tourney-hero">
        <div className="tourney-hero-inner">
          <p className="inv-eyebrow">Next Up Tournaments</p>
          <h1 className="tourney-title">Next Up Invitational.</h1>
          <p className="tourney-hero-copy">
            We want our tournaments to feel different from the moment teams walk in.
            The games matter, but the weekend around them matters too. That is the
            standard we are building toward.
          </p>
        </div>
      </header>

      <section className="tourney-standards">
        <div className="inv-section-head tourney-section-head">
          <span className="inv-num">01</span>
          <h2>Our Standard</h2>
        </div>
        <div className="tourney-standards-grid">
          {tournamentStandards.map((item) => (
            <article className="tourney-standard" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tourney-events">
        <div className="inv-section-head tourney-section-head">
          <span className="inv-num">02</span>
          <h2>Our Invitationals</h2>
        </div>
        <div className="tourney-card-grid">
          {tournamentCards.map((event) => (
            <article className="tourney-card" key={event.title}>
              <div className="tourney-card-meta">
                <span>{event.season}</span>
                <span>{event.status}</span>
              </div>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
              <Link className="tourney-card-link" to={event.to}>
                View Tournament
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="tourney-contact">
        <p>
          Interested in bringing your program to a Next Up tournament? Reach out and we
          will point you in the right direction.
        </p>
        <a href="mailto:invitational@nextuphoops.ca">invitational@nextuphoops.ca</a>
      </section>
    </motion.div>
  );
}

export function SpringInvitational() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="inv-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* ================= HERO ================= */}
      <header className="inv-hero">
        <div className="inv-hero-inner">
          <p className="inv-eyebrow">The Inaugural</p>
          <h1 className="inv-title">
            Next Up<br />
            <span>Spring Invitational</span>
          </h1>

          <p className="inv-hero-lead">
            A bigger stage. A new standard. Three days, eight divisions, and one
            weekend to make your mark.
          </p>

          <div className="inv-hero-meta">
            <div>
              <span className="inv-meta-label">Dates</span>
              <span>May 14–16, 2027</span>
            </div>
            <div>
              <span className="inv-meta-label">Location</span>
              <span>Edmonton, Alberta</span>
            </div>
            <div>
              <span className="inv-meta-label">Format</span>
              <span>Invitation Only</span>
            </div>
          </div>
        </div>

      </header>

      <div className="inv-hero-photo-banner">
        <img
          src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1600/v1797960595/cool-dunk_ig9fpg.jpg"
          alt="Next Up Hoops athlete finishing a dunk"
          loading="lazy"
        />
        <div className="inv-hero-photo-banner-overlay" aria-hidden="true" />
        <div className="inv-hero-tag">The Inaugural · May 2027</div>
      </div>

      {/* ================= TICKER ================= */}
      <div className="inv-ticker" aria-hidden="true">
        <div className="inv-ticker-track">
          {[...springTickerItems, ...springTickerItems].map((item, i) => (
            <span key={i}>{item} ·</span>
          ))}
        </div>
      </div>

      {/* ================= CREDIBILITY STATEMENT ================= */}
      <section className="inv-statement">
        <p className="inv-statement-eyebrow">A bigger stage. A new standard.</p>
        <p className="inv-statement-text">
          Following a Fall Invitational that brought together 50 teams, Next Up Hoops
          is introducing its inaugural Spring Invitational. Built on a larger scale,
          the event brings competitive boys' and girls' programs together for three
          days of basketball, athlete recognition, and a tournament experience
          designed to bring the basketball community together.
        </p>
      </section>

      {/* ================= 01 THE EVENT ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">01</span>
          <h2>The Event</h2>
        </div>
        <div className="inv-section-body">
          <p>
            The Next Up Spring Invitational brings together competitive basketball
            programs from across the region for a three-day tournament experience.
          </p>
          <p>
            With eight divisions and a four-game guarantee, the event is designed
            to provide meaningful competition and opportunities for athletes to be
            recognized throughout the weekend. From the opening games to
            Championship Sunday, every matchup is an opportunity to compete,
            perform, and earn recognition.
          </p>

          <div className="inv-callout">
            <p>
              The Spring Invitational is an invitation-only event, bringing together
              competitive programs that value development, preparation, and
              meaningful competition. Programs interested in participating are
              encouraged to contact our tournament team to inquire about an
              invitation.
            </p>
            <a href="mailto:invitational@nextuphoops.ca?subject=Next%20Up%20Spring%20Invitational%20-%20Request%20an%20Invitation">
              Request an Invitation
            </a>
          </div>

          {/* Placeholder: swap for official tournament photography when available */}
          <div className="inv-split-photo">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1797960595/girl-shooting_r1rqht.jpg"
              alt="Next Up Hoops athlete shooting over a defender"
              loading="lazy"
            />
            <div className="inv-photo-credit">A bigger stage, a new standard</div>
          </div>
        </div>
      </section>

      {/* ================= STATS BAND ================= */}
      <div className="inv-stats">
        <div className="inv-stats-inner" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="inv-stat">
            <strong>8</strong>
            <span>Divisions</span>
          </div>
          <div className="inv-stat">
            <strong>3</strong>
            <span>Tournament Days</span>
          </div>
          <div className="inv-stat">
            <strong>4</strong>
            <span>Game Guarantee</span>
          </div>
        </div>
      </div>

      {/* ================= 02 DIVISIONS & COMPETITION ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">02</span>
          <h2>Divisions &amp; Competition</h2>
        </div>
        <div className="inv-section-body">
          <p>
            Each division will compete for a championship, with awards presented to
            the top two teams. Throughout the tournament, standout performances will
            also be recognized through Player of the Game selections.
          </p>

          <div className="inv-div-group">Boys Divisions</div>
          <div className="inv-division-chips">
            <span className="inv-division-chip">U13 Boys</span>
            <span className="inv-division-chip">U15 Boys</span>
            <span className="inv-division-chip">U16 Boys</span>
            <span className="inv-division-chip">U17 Boys</span>
            <span className="inv-division-chip">U18 Boys</span>
          </div>

          <div className="inv-div-group">Girls Divisions</div>
          <div className="inv-division-chips">
            <span className="inv-division-chip">U13 Girls</span>
            <span className="inv-division-chip">U15 Girls</span>
            <span className="inv-division-chip">U18 Girls</span>
          </div>
        </div>
      </section>

      {/* ================= 03 TOURNAMENT VENUE ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">03</span>
          <h2>Tournament Venue</h2>
        </div>
        <div className="inv-section-body">
          <p>
            All tournament games will take place at The Centers North - Sports
            Complex, serving as the single venue for the Spring Invitational.
            Having every game at one location creates a more convenient
            experience for players, coaches, and families, who can follow the
            tournament and watch other divisions compete without travelling
            anywhere else.
          </p>
          <p>
            Venue assignments, schedules, parking information, and team check-in
            details will be provided to participating teams before the event.
          </p>

          <dl className="inv-info-rows">
            <div className="inv-info-row">
              <dt>Venue</dt>
              <dd>The Centers North - Sports Complex</dd>
            </div>
            <div className="inv-info-row">
              <dt>Location</dt>
              <dd>Edmonton, Alberta</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ================= 04 CHAMPIONSHIP SUNDAY & AWARDS ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">04</span>
          <h2>Championship Sunday &amp; Awards</h2>
        </div>
        <div className="inv-section-body">
          <p>
            Sunday, May 16, brings the tournament to its conclusion with championship
            games across all eight divisions. From the opening round to the final
            game, the weekend recognizes the teams and athletes who earn their place
            at the top.
          </p>
          <div className="inv-awards-grid">
            <div className="inv-award-block">
              <h3>Team Awards</h3>
              <ul>
                <li><strong>Division champions:</strong> championship awards for the top two teams</li>
              </ul>
            </div>
            <div className="inv-award-block">
              <h3>Individual Honors</h3>
              <ul>
                <li>Championship Game MVP award, every division</li>
                <li>Player of the Game selections throughout the weekend</li>
              </ul>
            </div>
          </div>
          <p style={{ marginTop: '2rem' }}>
            Each division championship includes dedicated scorekeepers provided by
            tournament staff, so coaches can focus on coaching all the way to the
            final buzzer.
          </p>

          <div className="inv-split-photo">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1797961342/_B8A7163_coslgy.jpg"
              alt="Next Up Hoops athlete receiving an award with coaches"
              loading="lazy"
            />
            <div className="inv-photo-credit">Recognition all weekend long</div>
          </div>
        </div>
      </section>

      {/* ================= 05 COACHES, SCOUTS & MEDIA ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">05</span>
          <h2>Coaches, Scouts &amp; Media</h2>
        </div>
        <div className="inv-section-body">
          <p>
            The Spring Invitational provides multiple opportunities to evaluate
            athletes throughout the weekend, including Friday tournament games,
            Saturday competition, and Championship Sunday.
          </p>
          <p>
            Next Up Studios provides dedicated media coverage throughout the
            weekend, capturing the competition, standout performances, and
            atmosphere across the event. Coverage includes tournament photography
            and game-day content, highlights, championship highlights, and event
            recaps and social media features.
          </p>

          <div className="inv-callout">
            <p>
              Coaches and scouts interested in attending can contact our tournament
              team to request an event information package, including participating
              teams, divisions, venue information, and schedules. Please include
              your name, organization, and coaching or scouting role when reaching
              out. Attendance does not guarantee recruitment, scholarships, or future
              opportunities.
            </p>
            <a href="mailto:invitational@nextuphoops.ca?subject=Next%20Up%20Spring%20Invitational%20-%20Coach%20or%20Scout%20Inquiry">
              Request Event Information
            </a>
          </div>
        </div>
      </section>

      {/* ================= 06 TEAM PACKAGE & EVENT SUPPORT ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">06</span>
          <h2>Team Package &amp; Event Support</h2>
        </div>
        <div className="inv-section-body">
          <p>Each participating team will receive an event package including:</p>
          <div className="inv-ledger">
            <div className="inv-row">
              <span className="inv-row-num">1.</span>
              <h3>Tournament Schedules &amp; Info</h3>
              <p>Full schedules and event information for every team.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">2.</span>
              <h3>Venue &amp; Check-In Details</h3>
              <p>Venue assignments, parking, and check-in details.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">3.</span>
              <h3>Rules &amp; Updates</h3>
              <p>Tournament rules and operational updates shared with every program.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">4.</span>
              <h3>Scorekeeper Wristbands</h3>
              <p>Two wristbands per team for designated volunteer scorekeepers.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">5.</span>
              <h3>Player of the Game Shirts</h3>
              <p>Tournament recognition for standout performances, every game.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">6.</span>
              <h3>Championship Sunday Scorekeepers</h3>
              <p>Dedicated scorekeepers provided by tournament staff for every Championship Sunday game.</p>
            </div>
          </div>
          <p style={{ marginTop: '2rem' }}>
            The weekend will also feature sponsor activations, giveaways, and fan
            engagement opportunities, bringing together athletes, families,
            spectators, and community partners both on and off the court.
          </p>

          {/* Placeholder: add team package / sponsor activation photography once available */}
          <div className="inv-split-photo">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1797960595/fans-celebrate_qgjbec.jpg"
              alt="Fans celebrating courtside"
              loading="lazy"
            />
            <div className="inv-photo-credit">Fans, giveaways, and game-day energy</div>
          </div>
        </div>
      </section>

      {/* ================= 07 TEAM ENTRY & REGISTRATION ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">07</span>
          <h2>Team Entry &amp; Registration</h2>
        </div>
        <div className="inv-section-body">
          <p className="inv-reg-intro">
            Team entry is offered through three registration pricing periods. Early
            entry means better value, so earlier is better.
          </p>
          <ul className="inv-fees">
            <li>
              <span className="inv-fee-label">Early Entry</span>
              <span className="inv-fee-dates">through February 28, 2027</span>
              <span className="inv-fee-amount">$725 + GST</span>
            </li>
            <li>
              <span className="inv-fee-label">Standard</span>
              <span className="inv-fee-dates">March 1–31, 2027</span>
              <span className="inv-fee-amount">$750 + GST</span>
            </li>
            <li>
              <span className="inv-fee-label">Late Entry</span>
              <span className="inv-fee-dates">April 1–23, 2027</span>
              <span className="inv-fee-amount">$775 + GST</span>
            </li>
          </ul>
          <p className="inv-reg-note">
            Registration closes April 23, 2027, or earlier if available divisions
            fill. Entry is invitation-only and subject to division availability.
          </p>
          <div className="inv-cta-wrap">
            <a
              className="inv-cta-btn inv-cta-btn-lg"
              href="mailto:invitational@nextuphoops.ca?subject=Next%20Up%20Spring%20Invitational%20-%20Request%20an%20Invitation"
            >
              Request an Invitation
            </a>
            <p className="inv-cta-reassure">
              Programs interested in participating are encouraged to reach out to
              inquire about an invitation.
            </p>
            <a className="inv-cta-email" href="mailto:invitational@nextuphoops.ca">
              invitational@nextuphoops.ca
            </a>
          </div>
        </div>
      </section>

      {/* ================= 08 FAQ ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">08</span>
          <h2>Coaches' FAQ</h2>
        </div>
        <div className="inv-section-body">
          <div className="inv-faq-list">
            <details className="inv-faq-item">
              <summary>Who is the Spring Invitational open to?</summary>
              <div className="inv-faq-answer">
                <p>
                  We invite competitive club teams, prep programs, basketball
                  academies, and high-performance programs. The tournament features
                  eight divisions: Boys U13, U15, U16, U17, and U18, plus Girls U13,
                  U15, and U18. If your program competes the right way and cares
                  about how athletes and families experience the weekend, request an
                  invitation and we will be in touch.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>Where is it held?</summary>
              <div className="inv-faq-answer">
                <p>
                  All games are hosted at The Centers North - Sports Complex,
                  over three days from May 14 to 16, 2027, in Edmonton, Alberta.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>How do we secure a team invitation?</summary>
              <div className="inv-faq-answer">
                <p>
                  The Spring Invitational is an invitation-only event. Contact our
                  tournament team at invitational@nextuphoops.ca to inquire about an
                  invitation. Team availability is limited, and all registrations
                  must be completed by April 23, 2027, unless divisions fill earlier.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What does team entry include?</summary>
              <div className="inv-faq-answer">
                <p>
                  Entry includes a team event package with tournament schedules,
                  venue and check-in details, two volunteer scorekeeper wristbands,
                  and Player of the Game shirts. Early entry is $725 + GST through
                  February 28, 2027, then $750 + GST through March 31, and $775 + GST
                  through the April 23 registration deadline.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What happens on Championship Sunday?</summary>
              <div className="inv-faq-answer">
                <p>
                  Championship games are played across all eight divisions, each with
                  dedicated scorekeepers provided by tournament staff, championship
                  awards for the top two teams, and a Championship Game MVP award.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What kind of media coverage will our athletes receive?</summary>
              <div className="inv-faq-answer">
                <p>
                  Next Up Studios covers the full weekend, including tournament
                  photography and game-day content, highlights, championship
                  highlights, and event recaps and social media features.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= CLOSING ================= */}
      {/* Placeholder: swap for official tournament photography when available */}
      <div className="inv-closing" style={{ background: '#000' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'url(https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1797961816/_B8A5240_dmgide.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
            filter: 'blur(35px) brightness(0.5)',
            transform: 'scale(1.1)',
          }}
        />
        <img
          src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1797961816/_B8A5240_dmgide.jpg"
          alt="Next Up Hoops athlete passing the ball"
          loading="lazy"
          style={{ objectFit: 'contain', filter: 'brightness(0.65) contrast(1.1)', position: 'relative' }}
        />
        <div className="inv-closing-overlay">
          <h2>What's Next Is Earned.</h2>
          <p>
            Bring your program to Edmonton for a bigger stage, a new standard, and a
            weekend built around competition and connection.
          </p>
        </div>
      </div>

    </motion.div>
  );
}

export function FallInvitational() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="inv-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* ================= HERO ================= */}
      <header className="inv-hero">
        <div className="inv-hero-inner">
          <p className="inv-eyebrow">The Inaugural</p>
          <h1 className="inv-title">
            Next Up<br />
            <span>Fall Invitational</span>
          </h1>

          <p className="inv-hero-lead">
            A premier invitation-only tournament bringing together Western Canada's top
            basketball programs for an unforgettable championship weekend.
          </p>

          <div className="inv-hero-meta">
            <div>
              <span className="inv-meta-label">Dates</span>
              <span>October 2–4, 2026</span>
            </div>
            <div>
              <span className="inv-meta-label">Location</span>
              <span>Edmonton, Alberta</span>
            </div>
            <div>
              <span className="inv-meta-label">Format</span>
              <span>Invitation Only</span>
            </div>
          </div>
        </div>

        <div className="inv-hero-emblem">
          <svg
            className="inv-seal"
            viewBox="0 0 420 420"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Next Up Fall Invitational official seal with Next Up logo, Edmonton Alberta 2026"
          >
            <defs>
              <path id="invArcTop" d="M 72 210 A 138 138 0 0 1 348 210" />
              <path id="invArcBottom" d="M 82 210 A 128 128 0 0 0 338 210" />
            </defs>

            {/* seal circles */}
            <circle cx="210" cy="210" r="202" fill="none" stroke="#f2f2f2" strokeWidth="2" />
            <circle cx="210" cy="210" r="186" fill="none" stroke="#4a4a4e" strokeWidth="1" />
            <circle cx="210" cy="210" r="118" fill="none" stroke="#4a4a4e" strokeWidth="1" />

            {/* curved text */}
            <text className="inv-seal-arc" fill="#f2f2f2">
              <textPath href="#invArcTop" startOffset="50%" textAnchor="middle">
                NEXT UP FALL INVITATIONAL
              </textPath>
            </text>
            <text className="inv-seal-arc" fill="#f2f2f2">
              <textPath href="#invArcBottom" startOffset="50%" textAnchor="middle">
                EDMONTON · ALBERTA
              </textPath>
            </text>

            {/* side diamonds */}
            <rect x="24" y="204" width="12" height="12" transform="rotate(45 30 210)" fill="#f2f2f2" />
            <rect x="384" y="204" width="12" height="12" transform="rotate(45 390 210)" fill="#f2f2f2" />

            {/* center logo */}
            <image
              href="/final_logo.jpg"
              x="135"
              y="135"
              width="150"
              height="150"
              preserveAspectRatio="xMidYMid meet"
              className="inv-seal-logo"
            />
          </svg>

          <div className="inv-hero-tag">The Inaugural · October 2026</div>
        </div>
      </header>

      {/* ================= TICKER ================= */}
      <div className="inv-ticker" aria-hidden="true">
        <div className="inv-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i}>{item} ·</span>
          ))}
        </div>
      </div>

      {/* ================= CREDIBILITY STATEMENT ================= */}
      <section className="inv-statement">
        <p className="inv-statement-eyebrow">Built by basketball people</p>
        <p className="inv-statement-text">
          We have spent years at tournaments across Canada and the United States, as
          players, coaches, and parents. We took the best of what we liked, fixed
          what we didn't, and built the tournament we always wanted to attend.
        </p>
      </section>

      {/* ================= 01 THE FIRST CHAPTER ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">01</span>
          <h2>The First Chapter</h2>
        </div>
        <div className="inv-section-body">
          <p>
            Every tradition has a first year. This is ours. In October 2026, the first
            Next Up Fall Invitational tips off in Edmonton. The programs that join us
            in year one will always be part of where this tournament began.
          </p>
          <p>
            That experience shaped every decision. We are not chasing the biggest event
            in Alberta. We are building the tournament athletes look forward to and
            coaches trust, the one families remember long after the final game. That
            standard shaped how our games are staffed, how championships are celebrated,
            and how the whole weekend feels from the moment a team walks in.
          </p>
          <p>
            Every game should feel organized. Every athlete should feel recognized. Every
            championship should feel worth earning. Every program should leave feeling
            like the weekend meant more than a schedule of games.
          </p>

          <div className="inv-callout">
            <p>
              The Invitational is invitation based. Not to keep programs out, but because
              we are building something worth being invited to. If your organization
              believes in player development and character, we want to hear from you. We
              are looking for programs that compete the right way and care about the
              experience athletes and families have all weekend.
            </p>
            <a href="mailto:invitational@nextuphoops.ca?subject=Next%20Up%20Fall%20Invitational%20-%20Request%20an%20Invitation">
              Request an Invitation
            </a>
          </div>

          {/* Placeholder: swap for official tournament photography when available */}
          <div className="inv-split-photo">
            <img
              src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1200/v1783538782/mancoach_yfkvxb.jpg"
              alt="Next Up Hoops coach with players"
              loading="lazy"
            />
            <div className="inv-photo-credit">Built by basketball people</div>
          </div>
        </div>
      </section>

      {/* ================= STATS BAND ================= */}
      <div className="inv-stats">
        <div className="inv-stats-inner">
          <div className="inv-stat">
            <strong>50</strong>
            <span>Team Field</span>
          </div>
          <div className="inv-stat">
            <strong>4</strong>
            <span>Games Guaranteed</span>
          </div>
          <div className="inv-stat">
            <strong>5</strong>
            <span>Divisions</span>
          </div>
          <div className="inv-stat">
            <strong>3</strong>
            <span>Days</span>
          </div>
        </div>
      </div>

      {/* ================= 02 THE EXPERIENCE ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">02</span>
          <h2>The Experience</h2>
        </div>
        <div className="inv-section-body">
          <p>Every team registration includes:</p>
          <div className="inv-ledger">
            <div className="inv-row">
              <span className="inv-row-num">1.</span>
              <h3>Four Guaranteed Games</h3>
              <p>Every team plays all weekend. Nobody travels for two games.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">2.</span>
              <h3>Certified Officials</h3>
              <p>Real competition needs real officiating, on every court.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">3.</span>
              <h3>Dedicated Scorekeepers</h3>
              <p>Professional game operations at every game, not just the finals.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">4.</span>
              <h3>Championship Bracket Play</h3>
              <p>Win your way in and play for something that counts.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">5.</span>
              <h3>Official Tournament Tee</h3>
              <p>Every registered athlete receives the inaugural tournament t-shirt.</p>
            </div>
            <div className="inv-row">
              <span className="inv-row-num">6.</span>
              <h3>Player of the Game</h3>
              <p>Awarded every game in every division, with a voucher for an exclusive Player of the Game tee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 SATURDAY NIGHT SHOWCASE (DARK) ================= */}
      <section className="inv-dark">
        <div className="inv-dark-inner">
          <div>
            <span className="inv-num">03</span>
            <h2>Saturday Night Showcase</h2>
            <p className="inv-dark-lead">
              When Saturday's games end, the building stays loud. The night belongs to
              the players, and every program can nominate athletes for All-Star
              consideration. The showcase brings teams together for an evening of
              All-Star competition, contests, and fan moments before Championship Sunday.
            </p>
            <div className="inv-chips">
              <div className="inv-chip">Boys All-Star Game</div>
              <div className="inv-chip">Girls All-Star Game</div>
              <div className="inv-chip">Slam Dunk Contest</div>
              <div className="inv-chip">Three Point Contest</div>
              <div className="inv-chip">Championship Sunday Exposure</div>
              <div className="inv-chip">Prize Giveaways</div>
            </div>
            <p className="inv-dark-note">
              Plus t-shirt tosses and fan giveaways throughout the night.
            </p>
          </div>

          {/* Placeholder: swap for official tournament photography when available */}
          <div className="inv-dark-photo">
            <div className="inv-dark-photo-frame">
              <img
                src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto:good,c_fill,g_north,h_1000,w_800/v1783556527/dunk-boy_ipkbbv.jpg"
                alt="Athlete finishing a dunk at the Saturday Night Showcase"
                loading="lazy"
              />
              <div className="inv-dark-photo-overlay" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 04 CHAMPIONSHIPS & AWARDS ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">04</span>
          <h2>Championships &amp; Awards</h2>
        </div>
        <div className="inv-section-body">
          <p>
            Each division champion receives a team trophy and first-place medals. A
            Finals MVP is selected in every division and receives an MVP ring.
          </p>
          <div className="inv-awards-grid">
            <div className="inv-award-block">
              <h3>Team Awards</h3>
              <ul>
                <li><strong>Division champions:</strong> team trophy + first-place medals</li>
              </ul>
            </div>
            <div className="inv-award-block">
              <h3>Individual Honors</h3>
              <ul>
                <li>Finals MVP ring in each division</li>
                <li>All-Tournament Team</li>
                <li>Boys &amp; Girls All-Star MVP</li>
                <li>Slam Dunk Champion</li>
                <li>Three Point Champion</li>
              </ul>
            </div>
          </div>
          <p style={{ marginTop: '2rem' }}>
            Next Up Studios covers the full weekend: professional photography, highlight
            videos, player interviews, and behind-the-scenes content. If it happens here,
            it gets captured.
          </p>
        </div>
      </section>

      {/* ================= 05 TOURNAMENT INFO ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">05</span>
          <h2>Tournament Information</h2>
        </div>
        <div className="inv-section-body">
          <dl className="inv-info-rows">
            <div className="inv-info-row">
              <dt>Dates</dt>
              <dd>October 2–4, 2026</dd>
            </div>
            <div className="inv-info-row">
              <dt>Venues</dt>
              <dd>The Center Sports Complex &amp; EYBA Centre, Edmonton</dd>
            </div>
            <div className="inv-info-row">
              <dt>Open To</dt>
              <dd>Club teams, prep programs, basketball academies, and high-performance programs, by invitation</dd>
            </div>
          </dl>

          <div className="inv-div-group">Boys Divisions</div>
          <table className="inv-div-table">
            <tbody>
              <tr><td>U13</td><td>Born in 2014 or later</td></tr>
              <tr><td>U15</td><td>Born in 2012 or later</td></tr>
              <tr><td>U18</td><td>Born in 2009 or later</td></tr>
            </tbody>
          </table>

          <div className="inv-div-group">Girls Divisions</div>
          <table className="inv-div-table">
            <tbody>
              <tr><td>U15</td><td>Born in 2012 or later</td></tr>
              <tr><td>U18</td><td>Born in 2009 or later</td></tr>
            </tbody>
          </table>

          <p style={{ marginTop: '2.5rem' }}>
            Around the courts, expect official tournament merchandise, food and
            concessions, fan giveaways, and interactive experiences running all weekend.
            Exclusive inaugural merchandise will be available while supplies last.
          </p>
        </div>
      </section>

      {/* ================= 06 TEAM ACCOMMODATIONS ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">06</span>
          <h2>Team Accommodations</h2>
        </div>
        <div className="inv-section-body">
          <div className="inv-hotel-panel">
            <div className="inv-hotel-copy">
              <span className="inv-hotel-kicker">Travel Planning</span>
              <h3>Preferred rates for travelling teams.</h3>
              <p>
                Preferred group rates are available at select Edmonton hotels for teams,
                athletes, and families attending the Fall Invitational. Use the hotel
                guide to review participating properties, rates, booking instructions,
                and reservation deadlines.
              </p>

              <ul className="inv-hotel-details">
                <li>Participating hotel options</li>
                <li>Group-rate information</li>
                <li>Booking instructions and deadlines</li>
              </ul>

              <div className="inv-hotel-actions">
                <a
                  className="inv-hotel-btn inv-hotel-btn-primary"
                  href="/fall-invitational-hotel-guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Hotel Guide <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="inv-hotel-btn inv-hotel-btn-secondary"
                  href="/fall-invitational-hotel-guide.pdf"
                  download
                >
                  Download PDF <span aria-hidden="true">↓</span>
                </a>
              </div>

              <p className="inv-hotel-note">
                Rates and room availability are managed by each participating hotel.
                Follow the booking instructions in the guide to access the group rate.
              </p>
            </div>

            <div className="inv-hotel-document" aria-hidden="true">
              <span className="inv-hotel-file-type">PDF</span>
              <div>
                <span>Next Up</span>
                <strong>Fall Invitational</strong>
              </div>
              <span className="inv-hotel-file-title">Hotel Guide · 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 07 REGISTRATION ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">07</span>
          <h2>Registration</h2>
        </div>
        <div className="inv-section-body">
          <p className="inv-reg-intro">
            Team entry is per roster and includes four games, tournament tees for every
            athlete, and full access to the Saturday Night Showcase.
          </p>
          <ul className="inv-fees">
            <li>
              <span className="inv-fee-label">Early bird</span>
              <span className="inv-fee-dates">through August 15</span>
              <span className="inv-fee-amount">$700 + GST</span>
            </li>
            <li>
              <span className="inv-fee-label">Standard</span>
              <span className="inv-fee-dates">August 16 to September 15</span>
              <span className="inv-fee-amount">$750 + GST</span>
            </li>
          </ul>
          <p className="inv-reg-note">
            The field is limited to 50 teams, and divisions close once they fill. Reach
            out and we will walk your program through the details.
          </p>
          <div className="inv-cta-wrap">
            <a
              className="inv-cta-btn inv-cta-btn-lg"
              href="mailto:invitational@nextuphoops.ca?subject=Next%20Up%20Fall%20Invitational%20-%20Request%20an%20Invitation"
            >
              Request an Invitation
            </a>
            <p className="inv-cta-reassure">Most invitations are reviewed within 24 hours.</p>
            <a className="inv-cta-email" href="mailto:invitational@nextuphoops.ca">
              invitational@nextuphoops.ca
            </a>
          </div>
        </div>
      </section>

      {/* ================= 08 FAQ ================= */}
      <section className="inv-section">
        <div className="inv-section-head">
          <span className="inv-num">08</span>
          <h2>Coaches' FAQ</h2>
        </div>
        <div className="inv-section-body">
          <div className="inv-faq-list">
            <details className="inv-faq-item">
              <summary>Who is the Invitational open to?</summary>
              <div className="inv-faq-answer">
                <p>
                  We invite club teams, prep programs, basketball academies, and
                  high-performance programs. Divisions are Boys U13 (born 2014 or later),
                  U15 (2012 or later), and U18 (2009 or later), plus Girls U15 (2012 or
                  later) and U18 (2009 or later). If your program competes the right way
                  and cares about how athletes and families experience the weekend,
                  request an invitation and we will be in touch.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>Where is it held?</summary>
              <div className="inv-faq-answer">
                <p>
                  Two Edmonton venues, The Center Sports Complex and the EYBA Centre, over
                  three days from October 2 to 4, 2026.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>Are preferred hotel rates available for travelling teams?</summary>
              <div className="inv-faq-answer">
                <p>
                  Yes. Preferred group rates are available at select Edmonton hotels.
                  Review the participating properties, booking instructions, and
                  reservation deadlines in the{' '}
                  <a
                    className="inv-faq-link"
                    href="/fall-invitational-hotel-guide.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Fall Invitational Hotel Guide
                  </a>.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>How do we secure a spot?</summary>
              <div className="inv-faq-answer">
                <p>
                  The field is limited to 50 teams and divisions close once they fill, so
                  earlier is better. Request an invitation at invitational@nextuphoops.ca and we
                  will walk your program through the details. Early bird pricing runs
                  through August 15.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What does the entry fee include?</summary>
              <div className="inv-faq-answer">
                <p>
                  Entry is per roster and covers four guaranteed games, an official
                  inaugural tournament tee for every registered athlete, certified
                  officials and dedicated scorekeepers on every court, Player of the Game
                  recognition each game, and full access to the Saturday Night Showcase.
                  Early bird is $700 + GST through August 15, then $750 + GST from August
                  16 to September 15.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>How many games are guaranteed?</summary>
              <div className="inv-faq-answer">
                <p>
                  Four games minimum for every team, win or lose. Every team plays all
                  weekend through bracket play or placement games. Nobody travels to
                  Edmonton for two games.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What is the tournament format?</summary>
              <div className="inv-faq-answer">
                <p>
                  Teams begin with pool play. Pool results determine whether each team
                  advances into bracket play or placement games for the remainder of the
                  tournament.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>How are the games officiated and run?</summary>
              <div className="inv-faq-answer">
                <p>
                  Certified officials work every court and dedicated scorekeepers run
                  every game, not just the finals. Professional game operations are the
                  standard for the whole weekend, so coaches can focus on coaching.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What kind of exposure will our athletes get?</summary>
              <div className="inv-faq-answer">
                <p>
                  Every program can nominate athletes for the Saturday Night Showcase
                  All-Star games. Next Up Studios covers the full weekend with professional
                  photography, highlight videos, and player interviews, so athletes leave
                  with real content, not just results.
                </p>
              </div>
            </details>

            <details className="inv-faq-item">
              <summary>What do champions receive?</summary>
              <div className="inv-faq-answer">
                <p>
                  Each division champion receives a team trophy and first-place medals. A
                  Finals MVP is selected in every division and receives an MVP ring. Other
                  individual honors include the All-Tournament Team, Boys and Girls All-Star
                  MVPs, and the Slam Dunk and Three Point champions.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ================= CLOSING ================= */}
      {/* Placeholder: swap for official tournament photography when available */}
      <div className="inv-closing">
        <img
          src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_1600/v1767666268/girl-scream_xcxmkx.jpg"
          alt="Next Up Hoops celebration"
          loading="lazy"
        />
        <div className="inv-closing-overlay">
          <h2>Be part of the beginning.</h2>
          <p>
            The first year only happens once. We invite your program to be part of where
            this tournament starts.
          </p>
        </div>
      </div>

    </motion.div>
  );
}
