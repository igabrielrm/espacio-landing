import { useMemo, useState } from "react";
import "./FeaturesExplorer.css";

type Audience = "seekers" | "hosts";
type Category = "All" | "Discovery" | "Reservations" | "Cloud Ops";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  audience: Audience;
  layer: string;
}

interface SpaceItem {
  id: string;
  name: string;
  location: string;
  capacity: number;
  hourlyRate: number;
  unavailableSlot: string;
}

interface AddonItem {
  id: string;
  label: string;
  price: number;
}

const FEATURES: FeatureItem[] = [
  {
    id: "smart-search",
    title: "Multi-Criteria Space Discovery",
    description:
      "Filter auditoriums, coworking hubs, and labs by capacity, equipment, and real-time availability.",
    category: "Discovery",
    audience: "seekers",
    layer: "Static UI + REST Query",
  },
  {
    id: "instant-booking",
    title: "Conflict-Free Slot Reservation",
    description:
      "Validate time windows atomically to prevent double bookings across concurrent user sessions.",
    category: "Reservations",
    audience: "seekers",
    layer: "Spring Boot + PostgreSQL",
  },
  {
    id: "digital-passes",
    title: "Instant Booking Summary",
    description:
      "Generate verified reservation codes with transparent hourly breakdowns and equipment add-ons.",
    category: "Reservations",
    audience: "seekers",
    layer: "JWT Auth + Redis Cache",
  },
  {
    id: "live-inventory",
    title: "Dynamic Space Publishing",
    description:
      "Publish rooms, adjust hourly rates, and attach amenities from a unified host workspace.",
    category: "Discovery",
    audience: "hosts",
    layer: "Spring Boot + MongoDB",
  },
  {
    id: "schedule-rules",
    title: "Automated Availability Windows",
    description:
      "Configure operating hours, maintenance blocks, and capacity thresholds per venue.",
    category: "Reservations",
    audience: "hosts",
    layer: "Java 21 Domain Rules",
  },
  {
    id: "aws-resilience",
    title: "Cloud-Native High Availability",
    description:
      "Served via Amazon S3 static assets and load-balanced Spring Boot services behind AWS ALB.",
    category: "Cloud Ops",
    audience: "hosts",
    layer: "AWS EC2 + ALB + Docker",
  },
];

const SPACES: SpaceItem[] = [
  {
    id: "auditorio-a",
    name: "Auditorio Central A",
    location: "Main Campus · Floor 1",
    capacity: 120,
    hourlyRate: 45,
    unavailableSlot: "11:30 – 13:30",
  },
  {
    id: "coworking-north",
    name: "Coworking Hub North",
    location: "Innovation Wing · Floor 2",
    capacity: 32,
    hourlyRate: 24,
    unavailableSlot: "14:00 – 16:00",
  },
  {
    id: "lab-302",
    name: "Innovation Lab 302",
    location: "Tech Building · Floor 3",
    capacity: 18,
    hourlyRate: 30,
    unavailableSlot: "09:00 – 11:00",
  },
];

const TIME_SLOTS = [
  "09:00 – 11:00",
  "11:30 – 13:30",
  "14:00 – 16:00",
  "16:30 – 18:30",
];

const ADDONS: AddonItem[] = [
  { id: "av", label: "4K Projector & Audio", price: 12 },
  { id: "wifi", label: "Dedicated Fiber Wi-Fi", price: 8 },
  { id: "kit", label: "Whiteboard & Markers", price: 5 },
];

const CATEGORIES: Category[] = ["All", "Discovery", "Reservations", "Cloud Ops"];

export default function FeaturesExplorer() {
  const [audience, setAudience] = useState<Audience>("seekers");
  const [category, setCategory] = useState<Category>("All");
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>("smart-search");

  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(SPACES[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string>("09:00 – 11:00");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["av"]);
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const visibleFeatures = useMemo(() => {
    return FEATURES.filter((item) => {
      const matchesAudience = item.audience === audience;
      const matchesCategory = category === "All" || item.category === category;
      return matchesAudience && matchesCategory;
    });
  }, [audience, category]);

  const activeSpace = useMemo(
    () => SPACES.find((space) => space.id === selectedSpaceId) ?? SPACES[0],
    [selectedSpaceId],
  );

  const addonsTotal = useMemo(() => {
    return ADDONS.reduce(
      (sum, addon) => (selectedAddons.includes(addon.id) ? sum + addon.price : sum),
      0,
    );
  }, [selectedAddons]);

  // Each time slot represents a 2-hour reservation block
  const estimatedTotal = activeSpace.hourlyRate * 2 + addonsTotal;

  const handleAudienceChange = (nextAudience: Audience) => {
    setAudience(nextAudience);
    setCategory("All");
    const firstMatch = FEATURES.find((item) => item.audience === nextAudience);
    if (firstMatch) {
      setSelectedFeatureId(firstMatch.id);
    }
  };

  const handleSpaceChange = (space: SpaceItem) => {
    setSelectedSpaceId(space.id);
    setBookingCode(null);
    if (selectedSlot === space.unavailableSlot) {
      const nextAvailable = TIME_SLOTS.find((slot) => slot !== space.unavailableSlot);
      if (nextAvailable) {
        setSelectedSlot(nextAvailable);
      }
    }
  };

  const toggleAddon = (addonId: string) => {
    setBookingCode(null);
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId],
    );
  };

  const handleSimulateBooking = () => {
    const prefix = activeSpace.id.slice(0, 3).toUpperCase();
    const slotDigit = TIME_SLOTS.indexOf(selectedSlot) + 1;
    setBookingCode(`ESP-${prefix}-2026-0${slotDigit}`);
  };

  return (
    <div className="features-explorer">
      <div className="explorer-toolbar" role="region" aria-label="Feature filters">
        <div className="audience-switch" role="tablist" aria-label="Target role">
          <button
            type="button"
            role="tab"
            aria-selected={audience === "seekers"}
            className={`audience-btn ${audience === "seekers" ? "is-active" : ""}`}
            onClick={() => handleAudienceChange("seekers")}
          >
            For Space Seekers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === "hosts"}
            className={`audience-btn ${audience === "hosts" ? "is-active" : ""}`}
            onClick={() => handleAudienceChange("hosts")}
          >
            For Space Hosts
          </button>
        </div>

        <div className="category-pills" aria-label="Feature category filter">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={`category-pill ${category === item ? "is-active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="explorer-grid">
        <div className="feature-cards" aria-label="ESPACIO capabilities">
          {visibleFeatures.length > 0 ? (
            visibleFeatures.map((feature) => (
              <button
                key={feature.id}
                type="button"
                aria-pressed={selectedFeatureId === feature.id}
                className={`feature-card ${
                  selectedFeatureId === feature.id ? "is-selected" : ""
                }`}
                onClick={() => setSelectedFeatureId(feature.id)}
              >
                <div className="feature-card-top">
                  <span className="feature-tag">{feature.category}</span>
                  <span className="feature-layer">{feature.layer}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </button>
            ))
          ) : (
            <div className="feature-card">
              <h3>No features in this filter</h3>
              <p>
                Switch back to &ldquo;All&rdquo; to inspect every capability for this role.
              </p>
            </div>
          )}
        </div>

        <aside
          className="simulator-panel"
          aria-label="Interactive space availability simulator"
        >
          <div className="simulator-header">
            <div>
              <p className="simulator-eyebrow">Live React Island</p>
              <h3>Availability &amp; Booking Preview</h3>
            </div>
            <span className="island-badge">client:visible</span>
          </div>

          <div className="simulator-group">
            <span className="simulator-label">1. Choose a space</span>
            <div className="space-selector">
              {SPACES.map((space) => (
                <button
                  key={space.id}
                  type="button"
                  aria-pressed={activeSpace.id === space.id}
                  className={`space-option ${
                    activeSpace.id === space.id ? "is-selected" : ""
                  }`}
                  onClick={() => handleSpaceChange(space)}
                >
                  <span>
                    <strong>{space.name}</strong>
                    <span className="space-meta">
                      {space.location} · Up to {space.capacity} people
                    </span>
                  </span>
                  <span className="space-rate">${space.hourlyRate}/hr</span>
                </button>
              ))}
            </div>
          </div>

          <div className="simulator-group">
            <span className="simulator-label">2. Select a 2-hour slot</span>
            <div className="slot-grid">
              {TIME_SLOTS.map((slot) => {
                const isBooked = slot === activeSpace.unavailableSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    aria-pressed={selectedSlot === slot}
                    className={`slot-btn ${selectedSlot === slot ? "is-selected" : ""}`}
                    onClick={() => {
                      setSelectedSlot(slot);
                      setBookingCode(null);
                    }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="simulator-group">
            <span className="simulator-label">3. Optional equipment</span>
            <div className="addon-list">
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    className={`addon-chip ${active ? "is-active" : ""}`}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <span>{active ? "✓" : "+"}</span>
                    <span>
                      {addon.label} (+${addon.price})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="simulator-summary">
            <div>
              <span className="summary-price">${estimatedTotal} USD</span>
              <span className="summary-note">
                2-hour block · {selectedSlot}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSimulateBooking}
            >
              Reserve Slot (Demo)
            </button>
          </div>

          {bookingCode && (
            <div className="booking-confirmation" role="status" aria-live="polite">
              <span>
                Reservation confirmed for <strong>{activeSpace.name}</strong> ({selectedSlot}) ·
                Code: <strong>{bookingCode}</strong>
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setBookingCode(null)}
              >
                Reset
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
