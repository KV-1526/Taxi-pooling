const services = [
  {
    id: 'airport',
    image:
      'https://play-lh.googleusercontent.com/bHXvF7H52HULPuF5tJPq_Q6dc0rKNQ9QC5w_pzblOXrahyjprj8OerLGXPW2giEY2TjRbzvfl2A7GPAimIBW',
    alt: 'Airport taxi',
    title: 'Airport Taxi',
    description:
      'Reliable airport pickup and drop services with flight tracking and on-time guarantee.',
  },
  {
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80',
    alt: 'Outstation taxi',
    title: 'Outstation Taxi',
    description:
      'Comfortable long-distance travel to Mysore, Coorg, Goa, and destinations across South India.',
  },
  {
    id: 'local',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    alt: 'Local taxi',
    title: 'Local Taxi',
    description:
      'Hourly and daily packages for city tours, business meetings, and local errands.',
  },
];

export default function Services() {
  return (
    <section className="services" id="outstation">
      <div className="container">
        <h2 className="section-title">
          Our <span className="highlight">Services</span>
        </h2>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card" id={service.id}>
              <img src={service.image} alt={service.alt} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
