import { Link } from "react-router-dom";
import { campus, nav } from "../site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <h2>Visit</h2>
          <ul>
            <li>Sunday 10am</li>
            <li>Blacktown West Public School</li>
            <li>
              <a href={campus.maps} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Connect</h2>
          <ul>
            <li>
              <a href={campus.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={campus.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
