import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
  Settings,
  Activity,
  Zap,
  Snowflake,
  Disc3,
  Gauge,
  BatteryCharging,
  Mail,
} from "lucide-react";

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const services = [
  {
    title: "Minor Service",
    desc: "Routine maintenance to keep your car running smoothly and reliably.",
    image: "photo-1486262715619-67b85e0b08d3",
    icon: Wrench,
  },
  {
    title: "Major Service",
    desc: "Comprehensive servicing focused on long-term performance and reliability.",
    image: "photo-1503376780353-7e6692767b70",
    icon: Settings,
  },
  {
    title: "Car Diagnostics",
    desc: "Computerised diagnostics to identify faults and guide accurate repairs.",
    image: "photo-1486006920555-c77dcf18193c",
    icon: Activity,
  },
  {
    title: "Electrical Works",
    desc: "Battery, wiring, electrical troubleshooting and related repairs.",
    image: "photo-1621905251189-08b45d6a269e",
    icon: Zap,
  },
];

const otherServices = [
  { title: "AC Service", icon: Snowflake },
  { title: "Brake Service", icon: Disc3 },
  { title: "Suspension", icon: Activity },
  { title: "Tyre Service", icon: Gauge },
  { title: "Battery Care", icon: BatteryCharging },
];

function Brand() {
  return (
    <a href="#" className="brand" aria-label="Brently Motor Works home">
      <span className="brand-mark">
        B<span>W</span>
      </span>
      <span className="brand-name">
        BRENTLY<strong>MOTOR WORKS</strong>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="nav-wrap">
        <Brand />
        <nav className="nav">
          <a className="active" href="#">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#workshop">Our Workshop</a>
          <a href="#care">Car Care</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-gold nav-book" href="#booking">
          <CalendarDays size={16} /> Book a Service
        </a>
        <a className="mobile-book" href="#booking" aria-label="Book a service">
          <CalendarDays size={17} />
        </a>
      </div>
    </header>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
      <span />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content wrap">
            <p className="hero-kicker">PREMIUM AUTOMOTIVE CARE</p>
            <h1>
              Discover
              <br />
              Driving <em>Pleasure.</em>
            </h1>
            <p className="hero-copy">
              Premium automotive care for all car brands.
              <br className="desktop" /> Professional servicing, diagnostics and repairs
              <br className="desktop" /> by skilled technicians you can trust.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#booking">
                <CalendarDays size={18} /> Book a Service
              </a>
              <a className="btn btn-outline" href="#services">
                Our Services <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" /> CARE THAT KEEPS YOU MOVING
            </div>
          </div>
          <div className="hero-bottom wrap">
            <div>
              <CarFront />
              <span>
                <b>All Car Brands</b>
                <small>Cars, SUVs and more</small>
              </span>
            </div>
            <div>
              <Wrench />
              <span>
                <b>Skilled Technicians</b>
                <small>Professional service team</small>
              </span>
            </div>
            <div>
              <Settings />
              <span>
                <b>Modern Diagnostics</b>
                <small>Careful fault assessment</small>
              </span>
            </div>
            <div>
              <ShieldCheck />
              <span>
                <b>Reliable &amp; Transparent</b>
                <small>Clear service communication</small>
              </span>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="wrap">
            <SectionEyebrow>OUR SERVICES</SectionEyebrow>
            <h2>Complete Car Care Under One Roof</h2>
            <p className="section-intro">
              From routine maintenance to complex repairs, explore automotive services
              designed to help keep your car in top condition.
            </p>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-photo">
                    <Image
                      src={photo(service.image, 700)}
                      alt={service.title}
                      fill
                      sizes="(max-width: 700px) 90vw, 25vw"
                    />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <service.icon size={19} />
                      <h3>{service.title}</h3>
                    </div>
                    <p>{service.desc}</p>
                    <a href="#booking">
                      Enquire now <ArrowRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="other-services">
              <h3>More ways we care for your car</h3>
              <div className="other-grid">
                {otherServices.map((service) => (
                  <div className="other-card" key={service.title}>
                    <service.icon />
                    <span>{service.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="why section" id="about">
          <div className="wrap why-grid">
            <div className="why-photo">
              <Image
                src={photo("photo-1486006920555-c77dcf18193c", 1100)}
                alt="Professional multi-bay automotive workshop"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />
              <span className="photo-caption">A WORKSHOP BUILT AROUND YOUR CAR</span>
            </div>
            <div className="why-copy">
              <SectionEyebrow>WHY BRENTLY</SectionEyebrow>
              <h2>A Trusted Partner for Your Car’s Care</h2>
              <p>
                Every car deserves attentive care. At Brently Motor Works, our focus
                is on professional service, thoughtful workmanship and keeping you
                informed throughout the process.
              </p>
              <ul>
                {[
                  "Professional service team",
                  "Workshop facilities and diagnostic capability",
                  "Clear communication about your vehicle’s needs",
                  "Care for cars across brands and segments",
                ].map((item) => (
                  <li key={item}>
                    <CheckCircle2 />
                    {item}
                  </li>
                ))}
              </ul>
              <a className="text-link" href="#contact">
                Get to know us <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="expertise section" id="care">
          <div className="wrap">
            <SectionEyebrow>OUR APPROACH</SectionEyebrow>
            <h2>Careful Work. Clear Communication.</h2>
            <p className="section-intro">
              A straightforward service experience, from your first enquiry to vehicle
              handover.
            </p>
            <div className="steps">
              <div>
                <span>01</span>
                <h3>Tell us what you need</h3>
                <p>Share your vehicle details and the service or concern.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Book a visit</h3>
                <p>Request a preferred date and time for the workshop.</p>
              </div>
              <div>
                <span>03</span>
                <h3>Vehicle assessment</h3>
                <p>Our team reviews the vehicle and discusses the next steps.</p>
              </div>
              <div>
                <span>04</span>
                <h3>Service &amp; handover</h3>
                <p>Stay informed while your vehicle receives attention.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="booking section" id="booking">
          <div className="wrap booking-grid">
            <div className="booking-copy">
              <SectionEyebrow>APPOINTMENTS</SectionEyebrow>
              <h2>
                Let’s Get Your Car
                <br />
                <em>Back on the Road.</em>
              </h2>
              <p>
                Request a service appointment with Brently Motor Works. Our team can
                get in touch to confirm the details.
              </p>
              <div className="booking-points">
                <span>
                  <Clock3 /> Preferred appointment time
                </span>
                <span>
                  <CarFront /> Your vehicle, your requirements
                </span>
                <span>
                  <Phone /> Direct follow-up from our team
                </span>
              </div>
              <p className="booking-disclaimer">
                Appointment requests are subject to confirmation by the workshop.
              </p>
            </div>

            <form
              className="booking-form"
              action="mailto:brentlymotorworks@gmail.com"
              method="post"
              encType="text/plain"
            >
              <h3>Book Your Service</h3>
              <p>Tell us a little about your vehicle.</p>
              <div className="form-grid">
                <label>
                  Your Name *
                  <input name="Customer name" placeholder="Enter your name" required />
                </label>
                <label>
                  Mobile Number *
                  <input
                    name="Mobile"
                    type="tel"
                    placeholder="+91 10-digit number"
                    required
                  />
                </label>
                <label>
                  Car Brand *
                  <select name="Car brand" required defaultValue="">
                    <option value="" disabled>
                      Select car brand
                    </option>
                    {[
                      "Maruti Suzuki",
                      "Hyundai",
                      "Tata",
                      "Mahindra",
                      "Honda",
                      "Toyota",
                      "Volkswagen",
                      "Skoda",
                      "Mercedes-Benz",
                      "BMW",
                      "Audi",
                      "Jaguar / Land Rover",
                      "Other",
                    ].map((brand) => (
                      <option key={brand}>{brand}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Car Model
                  <input name="Car model" placeholder="Enter car model" />
                </label>
                <label>
                  Service Required *
                  <select name="Service" required defaultValue="">
                    <option value="" disabled>
                      Select service
                    </option>
                    {[
                      "Minor Service",
                      "Major Service",
                      "Car Diagnostics",
                      "Electrical Works",
                      "AC Service",
                      "Brake Service",
                      "Suspension",
                      "Tyre Service",
                      "Other",
                    ].map((service) => (
                      <option key={service}>{service}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Preferred Date *
                  <input name="Preferred date" type="date" required />
                </label>
                <label className="full">
                  Preferred Time
                  <select name="Preferred time" defaultValue="">
                    <option value="">Select preferred time</option>
                    {[
                      "09:00 AM – 11:00 AM",
                      "11:00 AM – 01:00 PM",
                      "02:00 PM – 04:00 PM",
                      "04:00 PM – 06:00 PM",
                    ].map((time) => (
                      <option key={time}>{time}</option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  Additional Information
                  <textarea
                    name="Additional information"
                    rows={3}
                    placeholder="Tell us about your vehicle or concern (optional)"
                  />
                </label>
              </div>
              <button className="btn btn-gold submit" type="submit">
                <CalendarDays size={17} /> Request Appointment
              </button>
              <small className="form-note">
                This is an enquiry request, not an instant confirmed booking.
              </small>
            </form>
          </div>
        </section>

        <section className="workshop section" id="workshop">
          <div className="wrap">
            <div className="workshop-head">
              <div>
                <SectionEyebrow>INSIDE BRENTLY</SectionEyebrow>
                <h2>Our Workshop</h2>
                <p>A look at the people and place behind the service.</p>
              </div>
              <a className="text-link" href="#contact">
                Visit or contact us <ArrowRight size={16} />
              </a>
            </div>
            <div className="gallery">
              <div className="gallery-main">
                <Image
                  src={photo("photo-1486006920555-c77dcf18193c", 1200)}
                  alt="Automotive workshop interior"
                  fill
                  sizes="(max-width: 700px) 100vw, 55vw"
                />
              </div>
              <div>
                <Image
                  src={photo("photo-1503376780353-7e6692767b70", 700)}
                  alt="Car exterior"
                  fill
                  sizes="(max-width: 700px) 45vw, 22vw"
                />
              </div>
              <div>
                <Image
                  src={photo("photo-1486262715619-67b85e0b08d3", 700)}
                  alt="Automotive maintenance"
                  fill
                  sizes="(max-width: 700px) 45vw, 22vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="wrap contact-grid">
            <div>
              <SectionEyebrow>GET IN TOUCH</SectionEyebrow>
              <h2>We’re Here to Help.</h2>
              <p>
                Contact Brently Motor Works for service enquiries and appointment
                requests.
              </p>
            </div>
            <div className="contact-details">
              <a href="tel:+919909779779">
                <Phone />
                <span>
                  <small>CALL US</small>+91 9909 779 779
                </span>
              </a>
              <a href="mailto:brentlymotorworks@gmail.com">
                <Mail />
                <span>
                  <small>EMAIL</small>brentlymotorworks@gmail.com
                </span>
              </a>
              <div>
                <MapPin />
                <span>
                  <small>VISIT US</small>
                  Anand–Chikhodra Road, near Chikhodra Overbridge, Anand, Gujarat
                  388001
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Brand />
          <p>Discover Driving Pleasure.</p>
          <span>© {new Date().getFullYear()} Brently Motor Works. All rights reserved.</span>
        </div>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/919909779779"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Brently on WhatsApp"
      >
        <Phone size={19} />
      </a>
    </>
  );
}
