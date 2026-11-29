import { Link } from "react-router-dom";
import { gatherings } from "../site";

export function Events() {
  const items = gatherings();

  return (
    <ul className="events">
      {items.map((item) => (
        <li key={item.id} id={item.id}>
          <p className="when">{item.when}</p>
          <div>
            <h3 className="script">{item.title}</h3>
            <p>{item.detail}</p>
          </div>
          <Link className="link-arrow" to={item.href}>
            Details
          </Link>
        </li>
      ))}
    </ul>
  );
}
