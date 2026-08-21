import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import BrandMark from "../components/BrandMark";

const AUTH_KEY = "scf-manager-auth";
const DEMO_PIN = "1234";

export default function ManagerLogin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthed = sessionStorage.getItem(AUTH_KEY) === "true";
  if (isAuthed) {
    const destination = location.state?.from?.pathname || "/manager";
    return <Navigate to={destination} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (pin !== DEMO_PIN) {
      setError("That PIN is not recognised.");
      return;
    }

    sessionStorage.setItem(AUTH_KEY, "true");
    const destination = location.state?.from?.pathname || "/manager";
    navigate(destination, { replace: true });
  }

  return (
    <main className="min-h-screen bg-[#0f1a13] text-white grid place-items-center px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8">
          <ArrowLeft size={16} /> Client portal
        </Link>

        <div className="bg-white text-[#17201a] rounded-2xl p-6 sm:p-8 shadow-2xl">
          <BrandMark />
          <div className="mt-8 flex items-center gap-3">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-[#14532d]/10 text-[#14532d]">
              <LockKeyhole size={19} />
            </span>
            <div>
              <h1 className="text-xl font-bold">Farm Manager Access</h1>
              <p className="text-sm text-gray-500">Sign in to the command centre.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block text-sm font-semibold" htmlFor="manager-pin">
              Access PIN
              <input
                id="manager-pin"
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(event) => {
                  setPin(event.target.value);
                  setError("");
                }}
                className="mt-2 w-full rounded-lg border px-3 py-3 outline-none focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/20"
                placeholder="Enter PIN"
                autoFocus
              />
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" className="w-full rounded-lg bg-[#14532d] px-4 py-3 font-semibold text-white hover:bg-[#0f4023]">
              Enter Command Centre
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}