const ArrowIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo">
          <span className="logo-bangalore">Bangalore</span>
          <span className="logo-pro">Pro</span>
          <span className="logo-cabs">Cabs</span>
        </a>
        <nav className="nav">
          <a href="#" className="nav-link active">Home</a>
          <a href="#outstation" className="nav-link">Outstation Taxi</a>
          <a href="#airport" className="nav-link">Airport Taxi</a>
          <a href="#local" className="nav-link">Local Taxi</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        <a href="#booking-form" className="btn btn-yellow btn-sm">
          Book Now
          <ArrowIcon />
        </a>
        <button className="mobile-menu-btn" aria-label="Menu" type="button">
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
