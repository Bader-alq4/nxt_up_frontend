import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../css_files/ClubTeams.css';

export default function SpringBoys() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="program-page">
      <div className="program-container">

        {/* HERO */}
        <section className="program-hero">
          <div className="program-hero-text">
            <span className="program-eyebrow">Spring / Summer · April – July</span>
            <h1>
              Spring 2027<br />
              <span>Boys Program</span>
            </h1>
            <p className="program-lead">
              Setting the new standard. As Next Up Hoops enters its fourth year of operations,
              the Next Up Boys program is built for athletes who are serious about improving,
              competing, and contributing to a team environment. The Spring/Summer 2027 season
              is designed around purposeful development and meaningful competition, with a
              four-tournament schedule across Edmonton and Calgary, consistent weekly training,
              and a complete team experience.
            </p>
            <Link to="/ClubTeams/Spring-Tryouts" className="program-hero-tryout-btn">
              Register for Tryouts
            </Link>
          </div>

          <div className="boys-hero-images">
            <div className="boys-hero-primary">
              <img
                src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_900/v1767640380/boys-jumpshot_ir4tr4.jpg"
                alt="Next Up Hoops boys training"
                loading="eager"
                fetchpriority="high"
              />
            </div>
            <div className="boys-hero-secondary">
              <img
                src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_900/v1767375626/boys_group_highlight_dih4fc.jpg"
                alt="Next Up Hoops boys game action"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* PROGRAM OVERVIEW */}
        <section className="program-section">
          <h2>Program Overview</h2>
          <ul className="simple-list">
            <li><strong>Season:</strong> April – July 2027</li>
            <li><strong>Age Groups:</strong> U13–U18 Boys</li>
            <li><strong>Weekly Practices:</strong> 2</li>
            <li><strong>Practice Duration:</strong> 2 hours</li>
            <li><strong>Weekly Training:</strong> 4 hours</li>
            <li><strong>Tournament Opportunities:</strong> 4</li>
            <li><strong>Team Gear:</strong> Included</li>
            <li><strong>Player Hotel Accommodations:</strong> Included for scheduled out-of-town tournaments</li>
          </ul>
          <p>
            From the training floor to tournament competition, every part of the season has a
            purpose. Athletes will work through a consistent development schedule while
            representing Next Up Hoops at four tournament events throughout the spring and
            summer &mdash; two in Edmonton and two in Calgary.
          </p>
        </section>

        {/* DEVELOPMENT WITH PURPOSE */}
        <section className="program-section">
          <h2>Development With Purpose</h2>
          <p>
            Development is not measured by how much time an athlete spends in the gym. It is
            measured by what they learn, how they apply it, and how consistently they improve.
            Our weekly training is designed to build the individual athlete while developing the
            habits and understanding required to compete within a team system.
          </p>
          <div className="included-grid">
            <div className="included-item">
              <h3>Individual Skill Development</h3>
              <p>Shooting, ball handling, finishing, footwork, and advanced fundamentals built through focused individual training.</p>
            </div>
            <div className="included-item">
              <h3>Basketball IQ & Decision-Making</h3>
              <p>Offensive and defensive concepts that help athletes read the game and make better decisions in real time.</p>
            </div>
            <div className="included-item">
              <h3>Team Execution</h3>
              <p>Communication, spacing, and competitive drills that prepare athletes to execute within a team system.</p>
            </div>
            <div className="included-item">
              <h3>Tournament Preparation</h3>
              <p>Game-situation training that gets athletes ready to perform with confidence under tournament pressure.</p>
            </div>
            <div className="included-item">
              <h3>Next Up Studios</h3>
              <p>Professional media coverage throughout the season, including team photography, player features, game-day content, and tournament coverage.</p>
            </div>
          </div>
        </section>

        {/* THE COMPETITION */}
        <section className="program-section">
          <h2>The Competition</h2>
          <p>
            Competition is an essential part of development. It gives athletes the opportunity
            to test what they have worked on, adjust under pressure, and compete against
            programs from across the region. The 2027 schedule includes four tournament
            opportunities, with two events in Edmonton and two in Calgary.
          </p>

          <div className="tournament-option-block">
            <h3>01. Next Up Spring Invitational</h3>
            <p className="option-note">May 14&ndash;16, 2027 | Edmonton, Alberta</p>
            <p>
              Hosted by Next Up Hoops, our Spring Invitational brings teams together for a
              weekend of competition and community, including Next Up Showcase Night &mdash; an
              opportunity to celebrate the athletes and the work behind the season with
              families, coaches, and the wider basketball community.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>02. Genesis Classic</h3>
            <p className="option-note">May 21&ndash;23, 2027 | Calgary, Alberta</p>
            <p>
              A competitive opportunity on our scheduled season calendar, selected to challenge
              our athletes against strong programs and provide a meaningful benchmark for team
              performance.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>03. Alley-Oop Main Event</h3>
            <p className="option-note">June 4&ndash;6, 2027 | Calgary, Alberta</p>
            <p>
              One of the major events on the Alberta basketball calendar, providing a
              large-scale tournament experience across multiple facilities, including the
              University of Calgary and Olympic Oval.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>04A. Alberta Basketball Club Invitational</h3>
            <p className="option-note">June 19&ndash;20, 2027 | Edmonton, Alberta &middot; U15 and younger</p>
            <p>
              Our U15 and younger teams will close their tournament schedule at the Alberta
              Basketball Club Invitational, hosted by Alberta Basketball at the Saville
              Community Sports Centre.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>04B. Great Canadian Shootout</h3>
            <p className="option-note">July 1&ndash;4, 2027 | Edmonton, Alberta &middot; U16&ndash;U18</p>
            <p>
              Our U16&ndash;U18 teams will close their tournament schedule at the Great Canadian
              Shootout, one of the major summer tournament opportunities in Edmonton, which also
              incorporates the Alberta Youth Basketball Club Provincial Championship.
            </p>
          </div>

          <p>
            <em>
              Athletes will participate in the event designated for their age group, not both.
              Tournament selections, dates, and locations are subject to change. The Super 64
              Series (dates and location TBD) may be considered as an alternative to either of
              the two scheduled Calgary tournaments. The final schedule will be confirmed by
              Next Up Hoops.
            </em>
          </p>
        </section>

        {/* MORE THAN THE GAME */}
        <section className="program-section">
          <h2>More Than The Game</h2>
          <p>
            The expectations of a Next Up athlete extend beyond performance on the court. We
            want our athletes to develop the habits that support long-term growth:
            accountability, discipline, communication, confidence, and respect for the people
            around them.
          </p>
          <div className="included-grid">
            <div className="included-item">
              <h3>Accountability & Discipline</h3>
              <p>Athletes are expected to take ownership of their preparation, effort, and responsibilities to the team.</p>
            </div>
            <div className="included-item">
              <h3>Leadership & Mentorship</h3>
              <p>Athletes learn from their coaches and teammates while developing the confidence to lead and support others.</p>
            </div>
            <div className="included-item">
              <h3>Team Identity</h3>
              <p>Every team shares an understanding of its standards, expectations, and purpose, and takes pride in representing Next Up Hoops.</p>
            </div>
            <div className="included-item">
              <h3>The Complete Team Experience</h3>
              <p>From weekly training to tournament weekends, athletes feel supported, challenged, and part of something bigger than themselves.</p>
            </div>
          </div>
        </section>

        {/* TRAVEL & ACCOMMODATIONS */}
        <section className="program-section">
          <h2>Out-of-Town Tournaments & Accommodations</h2>
          <p>
            Player hotel accommodations are included for scheduled out-of-town tournaments in
            the program. This allows athletes to travel and stay together as a team, supporting
            the overall tournament experience.
          </p>

          <h3>Player Accommodations</h3>
          <p>
            Hotel accommodations for participating players are included for scheduled
            out-of-town tournament weekends. Players who prefer to stay with their families may
            opt out of the team hotel arrangement. In that case, families are responsible for
            arranging their own accommodations.
          </p>

          <h3>Parent & Family Accommodations</h3>
          <p>
            Parent and family hotel rooms are not included in the program fee. Where available,
            Next Up Hoops will work to arrange hotel room blocks so families have the option to
            stay near the team. All parent and family room costs remain the responsibility of
            the family.
          </p>

          <h3>Transportation</h3>
          <p>
            Transportation to and from tournament cities, hotels, and tournament venues is not
            included. Families are responsible for arranging transportation for their athletes.
            Additional tournament and travel information will be communicated to families as the
            season approaches.
          </p>
        </section>

        {/* REGISTRATION & PAYMENT */}
        <section className="program-section">
          <h2>Registration & Payment</h2>

          <div className="pricing-option-wrapper">
            <div className="pricing-option-header">
              <h3>U13&ndash;U18 Boys</h3>
              <span className="pricing-total">$1,995</span>
            </div>
            <p className="option-note">Season: April &ndash; July 2027</p>
            <ul className="simple-list">
              <li>Two structured practices per week</li>
              <li>Four hours of weekly development</li>
              <li>Registration for four scheduled tournament events</li>
              <li>Player hotel accommodations for scheduled out-of-town tournaments</li>
              <li>Official Next Up team gear</li>
              <li>Coaching and season-long athlete development</li>
              <li>Next Up Studios media coverage and athlete features</li>
            </ul>
          </div>

          <h3>Payment Schedule</h3>
          <ul className="simple-list">
            <li>$500 registration deposit</li>
            <li>Three monthly payments of $498.33</li>
          </ul>
          <p>
            The registration deposit secures the athlete's place in the program. The remaining
            balance is collected through three monthly payments, with the final payment adjusted
            by one cent to account for rounding. Alternative payment arrangements may be
            available upon request &mdash; families are encouraged to contact Next Up Hoops to
            discuss a payment schedule that better suits their circumstances.
          </p>
        </section>

        {/* FINANCIAL ACCESSIBILITY */}
        <section className="program-section">
          <h2>Financial Accessibility & Family Support</h2>
          <p>
            At Next Up Hoops, we believe access to quality basketball development should not
            depend on a family's financial circumstances. We encourage eligible families to
            explore available funding through KidSport and Canadian Tire Jumpstart, which
            provide financial assistance to help children participate in organized sport.
          </p>
          <ul className="simple-list">
            <li>
              <strong>KidSport Canada:</strong> Grants to help cover sport registration fees for
              eligible children. Learn more at{' '}
              <a href="https://kidsportcanada.ca" target="_blank" rel="noopener noreferrer">
                kidsportcanada.ca
              </a>
            </li>
            <li>
              <strong>Canadian Tire Jumpstart Charities:</strong> Individual child grants to help
              families with the cost of sport and recreation. Learn more at{' '}
              <a
                href="https://jumpstart.canadiantire.ca/pages/individual-child-grants"
                target="_blank"
                rel="noopener noreferrer"
              >
                jumpstart.canadiantire.ca
              </a>
            </li>
          </ul>
          <p>
            If registration costs are a concern, we encourage families to contact Next Up Hoops
            before ruling out participation. We want athletes to be evaluated on their
            commitment, character, and desire to improve &mdash; not their family's financial
            circumstances.
          </p>
        </section>

        {/* WHY NEXT UP BOYS */}
        <section className="program-section">
          <h2>Why Next Up Boys?</h2>
          <p>
            Entering our fourth year of operations, Next Up Hoops continues to build with a
            clear purpose: provide athletes with access to quality coaching, meaningful
            competition, and an environment that takes their development seriously. We are
            committed to creating opportunities for athletes who are overlooked, underfunded, or
            underestimated &mdash; developing players, building confidence, and helping young
            athletes find their place in the game.
          </p>
          <p style={{ fontWeight: 600, letterSpacing: '0.02em' }}>What's Next Is Earned.</p>
        </section>

        <section className="program-actions">
          <Link to="/ClubTeams" className="secondary-link">Back to Club Teams</Link>
        </section>

      </div>
    </div>
  );
}
