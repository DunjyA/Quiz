import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <div className="headerDiv">
      <h1>Which Element Are You?</h1>
      <p>(based on completely random things)</p>
      <div className="linkDiv">
        <Link to="/">Home</Link>
        <Link to="/quiz">Quiz</Link>
      </div>
    </div>
  );
}
