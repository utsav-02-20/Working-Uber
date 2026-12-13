import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpDown,
  Bike,
  Car,
  CheckCircle2,
  Clock,
  LogOut,
  Mail,
  MapPin,
  Navigation,
  ShieldCheck,
  User,
} from "lucide-react";
import { clearAuthToken, getUserProfile, logoutUser } from "../../api/auth";

const RIDE_OPTIONS = [
  {
    id: "bike",
    name: "Moto Bike",
    desc: "Quick solo hops through town",
    eta: "3 min",
    fare: "₹45",
    icon: Bike,
  },
  {
    id: "auto",
    name: "Clean Auto",
    desc: "Everyday local rides",
    eta: "4 min",
    fare: "₹85",
    icon: Navigation,
  },
  {
    id: "car",
    name: "Comfort Car",
    desc: "AC sedan & hatchback rides",
    eta: "6 min",
    fare: "₹160",
    icon: Car,
  },
];

const POPULAR_ROUTES = [
  { pickup: "Bhagalpur Junction", drop: "Patna Airport" },
  { pickup: "Tilka Manjhi Chowk", drop: "Sabour" },
  { pickup: "Nathnagar", drop: "Zero Mile, Bhagalpur" },
];

export default function UserHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [pickup, setPickup] = useState("Bhagalpur Junction");
  const [drop, setDrop] = useState("");
  const [selectedRide, setSelectedRide] = useState("car");
  const [bookingError, setBookingError] = useState("");
  const [activeRide, setActiveRide] = useState(null);

  useEffect(() => {
    let active = true;
    getUserProfile()
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        clearAuthToken("user");
        if (active) navigate("/userlogin", { replace: true });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/userlogin");
  };

  const handleSwapLocations = () => {
    setPickup(drop);
    setDrop(pickup);
    setBookingError("");
  };

  const handleBookRide = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !drop.trim()) {
      setBookingError("Please enter both pickup and drop locations.");
      return;
    }
    setBookingError("");
    const option = RIDE_OPTIONS.find((r) => r.id === selectedRide);
    setActiveRide({
      pickup: pickup.trim(),
      drop: drop.trim(),
      ride: option,
      requestedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] text-sm opacity-60">
        Loading your rider home...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#111] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] bg-[#efeae0] rounded-full blur-[90px]" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[45%] h-[45%] bg-[#e8efe8] rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-6 lg:py-8">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold tracking-tight">
              Rolling Dreams
            </Link>
            <span className="rounded-full bg-black text-white px-3 py-1 text-[11px] font-medium uppercase tracking-wider">
              Rider Home
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-white border border-black/10 px-4 py-1.5 text-xs">
              <User size={14} className="opacity-50" />
              <span className="font-medium">
                {[user?.fullname?.firstName, user?.fullname?.lastName]
                  .filter(Boolean)
                  .join(" ")}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/15 px-4 py-2 text-xs font-medium hover:bg-black hover:text-white transition cursor-pointer"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </header>

        {/* Main Grid */}
        <main className="mt-8 grid lg:grid-cols-[1.45fr_0.95fr] gap-8 items-start">
          {/* Left: Book a Ride */}
          <section className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
            <p className="text-[11px] uppercase tracking-widest opacity-45 font-medium">
              Bhagalpur • Clean Rides
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
              Where to today, {user?.fullname?.firstName}?
            </h1>
            <p className="mt-2 text-sm opacity-60">
              Pick your route and vehicle to request a verified captain nearby.
            </p>

            <form onSubmit={handleBookRide} className="mt-7 space-y-4">
              <div className="relative space-y-3">
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                  <MapPin size={16} className="mt-1 opacity-50 shrink-0" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                      Pickup Location
                    </p>
                    <input
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        setBookingError("");
                      }}
                      placeholder="Enter pickup point"
                      className="w-full bg-transparent outline-none text-sm font-medium mt-1"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSwapLocations}
                  title="Swap pickup and drop"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-white border border-black/10 shadow-sm grid place-items-center hover:bg-black hover:text-white transition cursor-pointer"
                >
                  <ArrowUpDown size={14} />
                </button>

                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                  <Navigation size={16} className="mt-1 opacity-50 shrink-0" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                      Drop Destination
                    </p>
                    <input
                      value={drop}
                      onChange={(e) => {
                        setDrop(e.target.value);
                        setBookingError("");
                      }}
                      placeholder="Where are you heading?"
                      className="w-full bg-transparent outline-none text-sm font-medium mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Routes */}
              <div className="flex flex-wrap gap-2 pt-1">
                {POPULAR_ROUTES.map((route) => (
                  <button
                    key={`${route.pickup}-${route.drop}`}
                    type="button"
                    onClick={() => {
                      setPickup(route.pickup);
                      setDrop(route.drop);
                      setBookingError("");
                    }}
                    className="rounded-full bg-[#faf8f5] border border-black/10 px-3 py-1.5 text-xs hover:border-black transition cursor-pointer"
                  >
                    {route.pickup} → {route.drop}
                  </button>
                ))}
              </div>

              {/* Vehicle Selection */}
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-widest opacity-45 font-medium mb-3">
                  Select Ride Option
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {RIDE_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = selectedRide === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedRide(option.id)}
                        className={`text-left rounded-2xl p-4 border transition cursor-pointer ${
                          isSelected
                            ? "bg-black text-white border-black"
                            : "bg-[#faf8f5] text-[#111] border-black/5 hover:border-black/25"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Icon size={18} />
                          <span className="text-sm font-semibold">
                            {option.fare}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-semibold">
                          {option.name}
                        </p>
                        <p
                          className={`mt-1 text-[11px] ${
                            isSelected ? "text-white/70" : "opacity-60"
                          }`}
                        >
                          {option.eta} away • {option.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {bookingError && (
                <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-600">
                  {bookingError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-[54px] rounded-full bg-black text-white text-sm font-medium flex items-center justify-between px-6 hover:bg-zinc-900 transition cursor-pointer"
              >
                Request {RIDE_OPTIONS.find((r) => r.id === selectedRide)?.name}
                <span className="h-8 w-8 rounded-full bg-white text-black grid place-items-center">
                  <ArrowRight size={16} />
                </span>
              </button>
            </form>

            {activeRide && (
              <div className="mt-6 rounded-2xl bg-[#e8efe8] border border-green-300/70 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-green-700 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-green-900">
                        Ride requested • {activeRide.ride.name} (
                        {activeRide.ride.fare})
                      </p>
                      <p className="mt-1 text-xs text-green-800">
                        {activeRide.pickup} → {activeRide.drop}
                      </p>
                      <p className="mt-1 text-[11px] text-green-700 flex items-center gap-1">
                        <Clock size={12} /> Requested at {activeRide.requestedAt}{" "}
                        • Matching with verified captains nearby
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveRide(null)}
                    className="rounded-full bg-white px-3 py-1 text-xs font-medium text-green-900 border border-green-300 hover:bg-green-900 hover:text-white transition cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right: Rider Profile & Info */}
          <aside className="space-y-6">
            <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-widest opacity-45 font-medium">
                  Rider Account
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5">
                  <ShieldCheck size={12} /> Verified
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                  <User size={16} className="opacity-40" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                      Full Name
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      {[user?.fullname?.firstName, user?.fullname?.lastName]
                        .filter(Boolean)
                        .join(" ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                  <Mail size={16} className="opacity-40" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                      Email
                    </p>
                    <p className="text-sm font-medium mt-0.5">{user?.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-[#111] text-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              <p className="text-[11px] uppercase tracking-widest text-white/50">
                Rider Promise
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                Clean cars, transparent fares.
              </h2>
              <ul className="mt-4 space-y-2 text-xs text-white/75">
                <li>• Verified local captains across Bhagalpur & Bihar</li>
                <li>• No surge pricing surprises</li>
                <li>• Instant ride booking from one dashboard</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
