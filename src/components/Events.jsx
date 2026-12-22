import React from 'react';
import '../css_files/Events.css';

const events = [
  {
    id: 1,
    title: 'Girls Tryouts',
    datetimes: [
      'January 16 & January 23, 2027 • U13–U18: 6:00 PM – 7:30 PM @ Commonwealth Community Recreation Centre'
    ],
  },
  {
    id: 2,
    title: 'Boys Tryouts',
    datetimes: [
      'January 16 & January 23, 2027 • U13–U15: 7:30 PM – 9:00 PM @ Commonwealth Community Recreation Centre',
      'January 17 & January 24, 2027 • U16–U18: 4:00 PM – 6:00 PM @ Central Lions Recreation Centre'
    ],
  },
];

export default function EventCardSection() {
  return (
    <section id="upcoming-events" className="events-wrapper">
      <h2 className="events-heading">Upcoming Events</h2>

      <div className="events-container">
        <div className="events-list">
          {events.map((event) => (
            <div className="event-card" key={event.id}>
              <h4 className="event-title">{event.title}</h4>

              {event.datetimes?.map((time, index) => (
                <p className="event-datetime" key={index}>{time}</p>
              ))}

              <p className="event-location">{event.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
