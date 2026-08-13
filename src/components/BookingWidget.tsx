import { Calendar, Users, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function defaultDates() {
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + 1);
  const checkout = new Date(checkin);
  checkout.setDate(checkout.getDate() + 4);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { checkin: fmt(checkin), checkout: fmt(checkout) };
}

export function BookingWidget({ variant = "hero" }: { variant?: "hero" | "compact" }) {
  const { checkin: defaultCheckin, checkout: defaultCheckout } = defaultDates();
  const [form, setForm] = useState({
    checkin: defaultCheckin,
    checkout: defaultCheckout,
    guests: "2 Adults",
    length: "Up to 40 ft",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.promise(new Promise((resolve) => setTimeout(resolve, 800)), {
      loading: "Searching for available sites...",
      success: "Found 29 available sites!",
      error: "Search failed",
    });
    setTimeout(() => {
      window.location.hash = "#sites";
    }, 850);
  };

  if (variant === "compact") {
    return (
      <form
        onSubmit={submit}
        className="grid gap-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 p-5 md:grid-cols-5 md:items-end shadow-xl"
      >
        <Field
          icon={<Calendar />}
          label="Check-in"
          type="date"
          value={form.checkin}
          onChange={(v) => setForm({ ...form, checkin: v })}
        />
        <Field
          icon={<Calendar />}
          label="Check-out"
          type="date"
          value={form.checkout}
          onChange={(v) => setForm({ ...form, checkout: v })}
        />
        <Field
          icon={<Users />}
          label="Guests"
          value={form.guests}
          onChange={(v) => setForm({ ...form, guests: v })}
        />
        <Field
          icon={<Truck />}
          label="RV Length"
          value={form.length}
          onChange={(v) => setForm({ ...form, length: v })}
        />
        <button
          className="rounded-xl bg-gradient-to-r from-[#B07045] to-[#855030] px-5 py-3 font-display font-bold text-white shadow-lg hover:from-[#CD8C5D] hover:to-[#B07045] transition-all hover:scale-[1.02] active:scale-95 border border-[#CD8C5D]/50"
          aria-label="Update Search"
        >
          Update Search
        </button>
      </form>
    );
  }

  return (
    <div className="w-full max-w-md rounded-3xl bg-black/40 p-8 text-cream shadow-2xl border border-white/10 backdrop-blur-xl group relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#B07045] to-[#855030] opacity-80" />
      <div className="flex items-center justify-center gap-3">
        <span className="text-xl">🌲</span>
        <h3 className="font-display text-2xl font-bold tracking-[0.15em] text-cream drop-shadow">
          BOOK YOUR STAY
        </h3>
        <span className="text-xl">🌲</span>
      </div>
      <p className="text-center font-script text-xl text-[#B07045] mt-1 mb-6 drop-shadow-sm">
        Find your perfect spot in the pines
      </p>

      <form onSubmit={submit} className="grid gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            icon={<Calendar />}
            label="Check-in"
            type="date"
            value={form.checkin}
            onChange={(v) => setForm({ ...form, checkin: v })}
          />
          <Field
            icon={<Calendar />}
            label="Check-out"
            type="date"
            value={form.checkout}
            onChange={(v) => setForm({ ...form, checkout: v })}
          />
        </div>
        <Field
          icon={<Users />}
          label="Guests"
          value={form.guests}
          onChange={(v) => setForm({ ...form, guests: v })}
        />
        <Field
          icon={<Truck />}
          label="RV Length"
          value={form.length}
          onChange={(v) => setForm({ ...form, length: v })}
        />

        <button
          className="mt-4 rounded-xl bg-gradient-to-r from-[#B07045] to-[#855030] px-6 py-4 font-display text-lg font-bold text-white shadow-lg hover:from-[#CD8C5D] hover:to-[#B07045] transition-all hover:scale-[1.02] active:scale-95 border border-[#CD8C5D]/50"
          aria-label="Search Availability"
        >
          Search Availability
        </button>
      </form>
    </div>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  type = "text",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-widest text-cream/70 mb-1.5 block ml-1">
        {label}
      </span>
      <div className="flex items-center gap-3 rounded-xl bg-black/30 px-4 py-3.5 border border-white/10 focus-within:border-white/30 focus-within:bg-black/50 transition-colors shadow-inner">
        <span className="text-[#B07045] [&>svg]:h-5 [&>svg]:w-5">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-cream placeholder:text-cream/40 focus:outline-none font-medium"
          aria-label={label}
        />
      </div>
    </label>
  );
}
