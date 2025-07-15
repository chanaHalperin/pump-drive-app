import { Link } from "react-router-dom";

export default function NavigationTester() {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>🔗 check navigation</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/login">/login</Link>
        </li>
        <li>
          <Link to="/transports-list">/transports-list</Link>
        </li>
        <li>
          <Link to="/archive-transports">/archive-transports</Link>
        </li>
        <li>
          <Link to="/transport/123">/transport/:id (example with id 123)</Link>
        </li>
        <li>
          <Link to="/update-transport/123">
            /update-transport/:id (example with id 123)
          </Link>
        </li>
        <li>
          <Link to="/map-tracking">/map-tracking</Link>
        </li>
        <li>
          <Link to="/doc-displayer">/doc-displayer</Link>
        </li>
        <li>
          <Link to="/privacy-policy">/privacy-policy</Link>
        </li>
        <li>
          <Link to="/status-selection">/status-selection popup</Link>
        </li>
        <li>
          <Link to="/transport-buttons">/transport-buttons</Link>
        </li>
      </ul>
    </div>
  );
}
