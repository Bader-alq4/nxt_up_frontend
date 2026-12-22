import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../css_files/ClubTeams.css';

export default function SpringGirls() {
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
              <span>Girls Program</span>
            </h1>
            <p className="program-lead">
              A new chapter. A bigger vision. As Next Up Hoops enters its fourth year of
              operations, Next Up Girls represents an important part of our continued growth
              &mdash; creating more opportunities for female athletes to develop, compete, and
              find their place in the game. The Spring/Summer 2027 season features a
              four-tournament schedule across Edmonton, Calgary, and Sylvan Lake, consistent
              weekly training, and a complete team experience.
            </p>
            <Link to="/ClubTeams/Spring-Tryouts" className="program-hero-tryout-btn">
              Register for Tryouts
            </Link>
          </div>

          <div className="girls-hero-images">
            <div className="girls-hero-block" />
            <div className="girls-hero-primary">
              <img
                src="https://res.cloudinary.com/dahquiy48/image/upload/f_auto,q_auto,w_900/v1767749524/new-girls-bench_ecazxk.jpg"
                alt="Next Up Hoops girls game action"
                loading="eager"
                fetchpriority="high"
              />
            </div>
            <div className="girls-hero-badge">
              <img
                src="/ovo-girl.JPG"
                alt="Next Up Hoops girls basketball player"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* PROGRAM OVERVIEW */}
        <section className="program-section">
          <h2>Program Overview</h2>
          <p>
            Our Spring/Summer program is open to female athletes across the U13&ndash;U18 age
            groups. Final team divisions will be determined by registration demand, athlete
            availability, and roster composition.
          </p>
          <ul className="simple-list">
            <li><strong>Season:</strong> April – July 2027</li>
            <li><strong>Age Groups:</strong> U13–U18 Girls</li>
            <li><strong>Weekly Practices:</strong> 2</li>
            <li><strong>Practice Duration:</strong> 2 hours per session</li>
            <li><strong>Weekly Training:</strong> 4 hours</li>
            <li><strong>Tournaments:</strong> 4</li>
            <li><strong>Team Gear:</strong> Included in registration</li>
            <li><strong>Player Hotel Accommodations:</strong> Included for scheduled out-of-town tournaments</li>
          </ul>
          <p>
            The 2027 schedule features four tournament experiences across Alberta, including
            events in Edmonton, Calgary, and Sylvan Lake.
          </p>
        </section>

        {/* DEVELOPMENT WITH DIRECTION */}
        <section className="program-section">
          <h2>Development With Direction</h2>
          <p>
            We believe development should be intentional. Athletes need quality instruction,
            opportunities to apply what they learn, and an environment that challenges them to
            take responsibility for their growth. Throughout the season, teams will participate
            in two structured practices each week, with each session lasting two hours.
          </p>
          <div className="included-grid">
            <div className="included-item">
              <h3>Individual Skill Development</h3>
              <p>Fundamentals and individual skill work built through focused, consistent training.</p>
            </div>
            <div className="included-item">
              <h3>Basketball IQ & Decision-Making</h3>
              <p>Offensive and defensive concepts that help athletes read the game and make better decisions.</p>
            </div>
            <div className="included-item">
              <h3>Team Execution</h3>
              <p>Communication and competitive drills that prepare athletes to execute within a team system.</p>
            </div>
            <div className="included-item">
              <h3>Next Up Studios</h3>
              <p>Team media, photography, and athlete features that capture the people and progress behind the program.</p>
            </div>
          </div>
          <p>
            Our objective is to help athletes become more confident, capable, and complete
            players.
          </p>
        </section>

        {/* THE COMPETITION */}
        <section className="program-section">
          <h2>The Competition</h2>
          <p>
            Competition is an essential part of player development. Throughout the
            Spring/Summer season, Next Up Girls teams will compete in four tournament events
            across Alberta &mdash; through Edmonton, Calgary, and Sylvan Lake &mdash; giving
            athletes a range of competitive environments and team experiences throughout the
            season.
          </p>

          <div className="tournament-option-block">
            <h3>01. Rocky Mountain Hoops Tournament</h3>
            <p className="option-note">April 23&ndash;25, 2027 | Edmonton, Alberta</p>
            <p>
              The season opens in Edmonton with an established tournament that gives teams their
              first opportunity to compete together, build chemistry, and put their early-season
              preparation into action.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>02. Next Up Spring Invitational</h3>
            <p className="option-note">May 14&ndash;16, 2027 | Edmonton, Alberta</p>
            <p>
              Hosted by Next Up Hoops, the Spring Invitational brings programs together for a
              weekend of competitive basketball, including Next Up Showcase Night &mdash; a
              signature event that brings the spotlight to the athletes and celebrates the
              talent and work happening throughout the basketball community.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>03. Alley-Oop Main Event</h3>
            <p className="option-note">June 4&ndash;6, 2027 | Calgary, Alberta</p>
            <p>
              A marquee stop on the Spring/Summer schedule, hosted at the University of Calgary,
              including the Olympic Oval. It's an opportunity to compete against new programs
              and experience a major basketball event on one of the season's standout stages.
            </p>
          </div>

          <div className="tournament-option-block">
            <h3>04. Rocky Mountain Hoops Sylvan Lake Long Weekend Beach Classic</h3>
            <p className="option-note">July 2&ndash;4, 2027 | Sylvan Lake, Alberta</p>
            <p>
              The season concludes in Sylvan Lake with a summer tournament weekend that brings
              competition and team experience together &mdash; one final opportunity to take the
              court and finish the season alongside teammates.
            </p>
          </div>

          <p>
            <em>
              Tournament schedules, game times, and additional event information will be shared
              with families as they become available.
            </em>
          </p>
        </section>

        {/* MORE THAN THE GAME */}
        <section className="program-section">
          <h2>More Than The Game</h2>
          <p>
            We want Next Up Girls to be a place where athletes build meaningful relationships,
            develop confidence, and feel proud of the team they represent. Our vision extends
            beyond individual teams, creating connections between younger and older athletes and
            building a community that continues to grow.
          </p>
          <div className="included-grid">
            <div className="included-item">
              <h3>Leadership & Mentorship</h3>
              <p>Older athletes play an important role in shaping the next generation through team culture, leadership, and positive relationships across age groups.</p>
            </div>
            <div className="included-item">
              <h3>Athlete Recognition & Stories</h3>
              <p>Every athlete has a story worth telling &mdash; Next Up Studios captures the people, progress, and experiences behind our program.</p>
            </div>
            <div className="included-item">
              <h3>The Complete Team Experience</h3>
              <p>Official Next Up Hoops team gear is included in season registration, so athletes can take pride in representing their team.</p>
            </div>
            <div className="included-item">
              <h3>A Growing Community</h3>
              <p>Building a program and community that female athletes can grow with, contribute to, and be proud of representing.</p>
            </div>
          </div>
        </section>

        {/* TRAVEL & ACCOMMODATIONS */}
        <section className="program-section">
          <h2>Out-of-Town Tournaments & Accommodations</h2>
          <p>
            Tournament weekends are an important part of the Next Up Girls experience. For
            scheduled out-of-town competitions, Next Up Hoops coordinates player hotel
            accommodations and provides families with the information needed to plan their
            travel.
          </p>

          <h3>Player Hotel Accommodations</h3>
          <p>
            Player hotel accommodations are included in the season registration for scheduled
            out-of-town tournaments. Team room arrangements allow athletes to stay together and
            experience tournament weekends as a group. Players who prefer to stay with their own
            families may opt out of team accommodations and are responsible for arranging their
            own stay.
          </p>

          <h3>Parent & Family Accommodations</h3>
          <p>
            Hotel room blocks will be arranged at the team hotel for parents and families who
            wish to travel and stay alongside the team. Families are responsible for booking and
            paying for their own rooms, with booking instructions shared ahead of each
            tournament.
          </p>

          <h3>Transportation</h3>
          <p>
            Transportation to and from tournament locations is the responsibility of each player
            and their family. Families must arrange their own transportation to tournament
            cities, hotels, and competition venues; transportation is not included in the season
            registration. Tournament schedules, hotel information, and additional travel details
            will be communicated to families ahead of each event.
          </p>
        </section>

        {/* REGISTRATION & PAYMENT */}
        <section className="program-section">
          <h2>Registration & Payment</h2>

          <div className="pricing-option-wrapper">
            <div className="pricing-option-header">
              <h3>U13&ndash;U18 Girls</h3>
              <span className="pricing-total">$1,895</span>
            </div>
            <p className="option-note">Season: April &ndash; July 2027</p>
            <ul className="simple-list">
              <li>Two structured practices per week (4 hours of development)</li>
              <li>Four tournament registrations</li>
              <li>Player hotel accommodations for scheduled out-of-town tournaments</li>
              <li>Official Next Up Hoops team gear</li>
              <li>Next Up Studios team media and photography</li>
              <li>Athlete mentorship and team programming</li>
            </ul>
          </div>

          <h3>Payment Options</h3>
          <p>Families may register through either of the following payment arrangements:</p>
          <ul className="simple-list">
            <li><strong>Full payment:</strong> $1,895</li>
            <li><strong>Payment plan:</strong> $395 initial deposit, then three monthly payments of $500</li>
          </ul>
          <p>
            The initial deposit secures the athlete's registration and is applied toward the
            total season fee. Alternative payment arrangements may be available upon request
            &mdash; families are encouraged to contact Next Up Hoops to discuss a payment
            schedule that better suits their circumstances.
          </p>
        </section>

        {/* FINANCIAL ACCESSIBILITY */}
        <section className="program-section">
          <h2>Financial Accessibility & Family Support</h2>
          <p>
            At Next Up Hoops, we believe financial circumstances should never determine whether
            a young athlete gets the opportunity to play, develop, and compete. We actively
            encourage families to explore financial assistance opportunities that can help make
            participation possible.
          </p>
          <ul className="simple-list">
            <li>
              <strong>KidSport Canada:</strong> Helps children from families facing financial
              barriers participate in organized sport. Learn more at{' '}
              <a href="https://kidsportcanada.ca" target="_blank" rel="noopener noreferrer">
                kidsportcanada.ca
              </a>
            </li>
            <li>
              <strong>Canadian Tire Jumpstart Charities:</strong> Individual child grants to help
              families overcome financial and accessibility barriers to sport. Learn more at{' '}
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

        {/* WHY NEXT UP GIRLS */}
        <section className="program-section">
          <h2>Why Next Up Girls?</h2>
          <p>
            As we enter our fourth year of operations, Next Up Hoops remains committed to a
            simple belief: talented and hardworking athletes deserve access to quality
            development opportunities, regardless of where they start. Our commitment is to the
            athlete, not just the roster &mdash; we want players to leave each season with more
            confidence, more experience, stronger relationships, and a better understanding of
            their game.
          </p>
          <p>
            Next Up Girls is part of a bigger vision: building a program and community that
            female athletes can grow with, contribute to, and be proud of representing. The next
            chapter of Next Up Girls starts here.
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
