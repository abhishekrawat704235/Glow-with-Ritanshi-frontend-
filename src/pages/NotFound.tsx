import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="pt-40 pb-32 container-px text-center flex flex-col items-center">
      <Sparkles size={30} className="text-wine-500 mb-6" />
      <span className="font-display text-6xl text-ink/15">404</span>
      <h1 className="font-display text-3xl mt-4">This page couldn't be found</h1>
      <p className="text-ink/60 mt-3 max-w-md">
        The page you're looking for may have been moved or no longer exists. Let's get you back on track.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/booking" className="btn-secondary">Book an Appointment</Link>
      </div>
    </div>
  );
}
