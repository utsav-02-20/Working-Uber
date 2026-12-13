import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Car,
  Check,
  Clock,
  IndianRupee,
  LogOut,
  Mail,
  MapPin,
  Navigation,
  Power,
  Star,
  Truck,
  X,
} from "lucide-react";
import {
  clearAuthToken,
  getCaptainProfile,
  logoutCaptain,
} from "../../api/auth";

const SAMPLE_REQUEST = {
  id: "REQ-1042",
  passenger: "Aarav Verma",
  pickup: "Bhagalpur Junction",
  drop: "Tilka Manjhi Chowk",
  distance: "4.2 km",
  fare: "₹135",
};

export default function CaptainHome() {
  const navigate = useNavigate();
  const [captain, setCaptain] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isOnline, setIsOnline] = useState(false);
  const [incomingRide, setIncomingRide] = useState(SAMPLE_REQUEST);
  const [activeTrip, setActiveTrip] = useState(null);
  const [completedTrips, setCompletedTrips] = useState(0);
  const [todayEarnings, setTodayEarnings] = useState(0);

  useEffect(() => {
    let active = true;
    getCaptainProfile()
      .then((data) => {
        if (active) setCaptain(data.captain);
      })
      .catch(() => {
        clearAuthToken("captain");
        if (active) navigate("/captainlogin", { replace: true });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    await logoutCaptain();
    navigate("/captainlogin");
  };

  const handleToggleOnline = () => {
    const next = !isOnline;
    setIsOnline(next);
    if (next && !incomingRide && !activeTrip) {
      setIncomingRide(SAMPLE_REQUEST);
    }
  };

  const handleAcceptRide = () => {
    if (!incomingRide) return;
    setActiveTrip({ ...incomingRide, status: "heading_to_pickup" });
    setIncomingRide(null);
  };

  const handleDeclineRide = () => {
    setIncomingRide(null);
  };

  const handleCompleteTrip = () => {
    setCompletedTrips((prev) => prev + 1);
    setTodayEarnings((prev) => prev + 135);
    setActiveTrip(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] text-sm opacity-60">
        Loading captain dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#111]">
      {/* Dark Captain Top Header */}
      <header className="bg-[#111] text-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-lg font-bold tracking-tight">
              Rolling Dreams
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wider">
              <Truck size={12} /> Captain Home
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleOnline}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                isOnline
                  ? "bg-green-500 text-black hover:bg-green-400"
                  : "bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black"
              }`}
            >
              <Power size={14} />
              {isOnline ? "Online • Accepting Rides" : "Offline • Go Online"}
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs font-medium hover:bg-white hover:text-black transition cursor-pointer"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Greeting + Stats */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-[24px] bg-[#111] text-white p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-widest text-white/50">
              Captain On Duty
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              {captain?.fullname?.firstName} {captain?.fullname?.lastName}
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/70">
              <BadgeCheck size={14} className="text-green-400" />
              {isOnline ? "Available for rides" : "Currently offline"}
            </p>
          </div>

          <div className="rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-[10px] uppercase tracking-widest opacity-45 font-medium">
              Today&apos;s Earnings
            </p>
            <p className="mt-2 text-2xl font-semibold flex items-center gap-1">
              <IndianRupee size={20} /> {todayEarnings}
            </p>
            <p className="mt-1 text-xs opacity-50">Direct fare payout</p>
          </div>

          <div className="rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-[10px] uppercase tracking-widest opacity-45 font-medium">
              Completed Trips
            </p>
            <p className="mt-2 text-2xl font-semibold">{completedTrips}</p>
            <p className="mt-1 text-xs opacity-50">This session</p>
          </div>

          <div className="rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-[10px] uppercase tracking-widest opacity-45 font-medium">
              Captain Rating
            </p>
            <p className="mt-2 text-2xl font-semibold flex items-center gap-1.5">
              4.9 <Star size={18} className="fill-amber-400 text-amber-400" />
            </p>
            <p className="mt-1 text-xs opacity-50">Verified BR-10 partner</p>
          </div>
        </section>

        {/* Main Panel + Vehicle Profile */}
        <section className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
          {/* Left: Ride Dispatch */}
          <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest opacity-45 font-medium">
                  Ride Dispatch
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {activeTrip
                    ? "Active Trip"
                    : isOnline
                    ? "Incoming Ride Requests"
                    : "You are Offline"}
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isOnline
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>

            {!isOnline && !activeTrip && (
              <div className="mt-6 rounded-2xl bg-[#faf8f5] border border-black/5 p-6 text-center">
                <p className="text-sm font-medium">
                  Switch your status to Online to start receiving ride requests in
                  Bhagalpur.
                </p>
                <button
                  type="button"
                  onClick={handleToggleOnline}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-black text-white px-6 py-3 text-xs font-medium hover:bg-zinc-900 transition cursor-pointer"
                >
                  <Power size={14} /> Go Online Now
                </button>
              </div>
            )}

            {isOnline && !activeTrip && incomingRide && (
              <div className="mt-6 rounded-2xl bg-[#faf8f5] border border-black/10 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-50">
                    New Ride • {incomingRide.id}
                  </span>
                  <span className="text-lg font-bold">{incomingRide.fare}</span>
                </div>

                <p className="mt-2 text-base font-semibold">
                  Passenger: {incomingRide.passenger}
                </p>

                <div className="mt-4 space-y-2.5 text-sm">
                  <p className="flex items-center gap-2">
                    <MapPin size={15} className="opacity-50" />
                    <span className="opacity-60">Pickup:</span>
                    <span className="font-medium">{incomingRide.pickup}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Navigation size={15} className="opacity-50" />
                    <span className="opacity-60">Drop:</span>
                    <span className="font-medium">{incomingRide.drop}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs opacity-60">
                    <Clock size={14} /> Trip distance: {incomingRide.distance}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleDeclineRide}
                    className="h-11 rounded-full border border-black/15 bg-white text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-zinc-100 transition cursor-pointer"
                  >
                    <X size={15} /> Decline
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptRide}
                    className="h-11 rounded-full bg-black text-white text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-zinc-900 transition cursor-pointer"
                  >
                    <Check size={15} /> Accept Ride
                  </button>
                </div>
              </div>
            )}

            {isOnline && !activeTrip && !incomingRide && (
              <div className="mt-6 rounded-2xl bg-[#faf8f5] border border-black/5 p-6 text-center">
                <p className="text-sm opacity-70">
                  Scanning nearby rider requests around Bhagalpur...
                </p>
                <button
                  type="button"
                  onClick={() => setIncomingRide(SAMPLE_REQUEST)}
                  className="mt-4 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium hover:bg-black hover:text-white transition cursor-pointer"
                >
                  Simulate Incoming Ride
                </button>
              </div>
            )}

            {activeTrip && (
              <div className="mt-6 rounded-2xl bg-[#e8efe8] border border-green-300/70 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-green-800">
                    {activeTrip.status === "heading_to_pickup"
                      ? "Heading to Pickup"
                      : "Trip In Progress"}
                  </span>
                  <span className="text-lg font-bold text-green-950">
                    {activeTrip.fare}
                  </span>
                </div>

                <p className="mt-2 text-base font-semibold text-green-950">
                  {activeTrip.passenger}
                </p>
                <p className="mt-1 text-xs text-green-900">
                  {activeTrip.pickup} → {activeTrip.drop} ({activeTrip.distance}
                  )
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {activeTrip.status === "heading_to_pickup" ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTrip({ ...activeTrip, status: "in_progress" })
                      }
                      className="rounded-full bg-black text-white px-5 py-2.5 text-xs font-medium hover:bg-zinc-900 transition cursor-pointer"
                    >
                      Start Trip
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCompleteTrip}
                      className="rounded-full bg-green-700 text-white px-5 py-2.5 text-xs font-medium hover:bg-green-800 transition cursor-pointer"
                    >
                      Complete Trip (+{activeTrip.fare})
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveTrip(null)}
                    className="rounded-full bg-white border border-green-300 px-4 py-2.5 text-xs font-medium text-green-900 hover:bg-green-900 hover:text-white transition cursor-pointer"
                  >
                    Cancel Trip
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Captain & Vehicle Details */}
          <aside className="rounded-[28px] border border-black/[0.08] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)] space-y-3">
            <p className="text-[11px] uppercase tracking-widest opacity-45 font-medium">
              Captain & Vehicle Profile
            </p>

            <div className="flex items-center gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
              <Truck size={16} className="opacity-40" />
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                  Captain Name
                </p>
                <p className="text-sm font-medium mt-0.5">
                  {[captain?.fullname?.firstName, captain?.fullname?.lastName]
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
                <p className="text-sm font-medium mt-0.5">{captain?.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
              <Car size={16} className="opacity-40 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                  Registered Vehicle
                </p>
                <p className="text-sm font-medium mt-0.5">
                  {captain?.vehicle?.vehicleModel
                    ? `${captain.vehicle.vehicleModel} • `
                    : ""}
                  {captain?.vehicle?.color} • {captain?.vehicle?.plate}
                </p>
                <p className="text-xs opacity-60 mt-1 capitalize">
                  {captain?.vehicle?.vehicleType?.replace("_", " ")} •{" "}
                  {captain?.vehicle?.capacity} seats
                </p>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
