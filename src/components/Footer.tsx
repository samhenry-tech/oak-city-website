import { Link } from "react-router-dom";
import { campus, nav } from "../site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-white.png" alt="Oak City Church" width={852} height={601} />
          <p>A church in the heart of Blacktown, part of the Crossway family.</p>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            {campus.addressLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>Sunday 10am</li>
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
              <a href={`mailto:${campus.email}`}>{campus.email}</a>
            </li>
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
            <li>
              <a href={campus.youtube} target="_blank" rel="noreferrer">
                YouTube
              </a>
            </li>
            <li>
              <a href={campus.crossway} target="_blank" rel="noreferrer">
                Crossway
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap legal">
        <p>
          Oak City is a campus of Crossway Baptist Church. ABN {campus.giving.abn}.
        </p>
        <p>
          <a href={campus.childSafety} target="_blank" rel="noreferrer">
            Child safety
          </a>
          <span aria-hidden="true"> · </span>
          <a href={campus.privacy} target="_blank" rel="noreferrer">
            Legal and privacy
          </a>
        </p>
      </div>
    </footer>
  );
}
