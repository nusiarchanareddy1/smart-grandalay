import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const NotFound = () => (
  <div className="public-page">
    <Navbar />
    <div className="not-found fade-in">
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  </div>
);

export default NotFound;
