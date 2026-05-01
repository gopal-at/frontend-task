"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

/** Available delivery zones */
const ZONES: readonly string[] = [
  "Banasree",
  "Gulshan",
  "Dhanmondi",
  "Mirpur",
  "Uttara",
] as const;

/** Areas grouped by zone */
const AREAS: Readonly<Record<string, readonly string[]>> = {
  Banasree: ["Block A", "Block B", "Block C", "Block D"],
  Gulshan: ["Gulshan 1", "Gulshan 2", "Badda", "Natun Bazar"],
  Dhanmondi: ["Road 1-10", "Road 11-20", "Road 21-30", "Jigatola"],
  Mirpur: ["Section 1-3", "Section 6-7", "Section 10-12", "Pallabi"],
  Uttara: ["Sector 1-4", "Sector 5-9", "Sector 10-14", "Diabari"],
};

export default function LocationPage() {
  const router = useRouter();
  const { setLocation } = useAuthStore();

  const [selectedZone, setSelectedZone] = useState("");
  const [selectedArea, setSelectedArea] = useState("");

  const availableAreas = selectedZone ? AREAS[selectedZone] ?? [] : [];
  const isValid = selectedZone.length > 0 && selectedArea.length > 0;

  const handleZoneChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>): void => {
      setSelectedZone(e.target.value);
      setSelectedArea("");
    },
    []
  );

  const handleAreaChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>): void => {
      setSelectedArea(e.target.value);
    },
    []
  );

  const handleSubmit = useCallback((): void => {
    if (!isValid) return;
    setLocation(selectedZone, selectedArea);
    router.push("/home");
  }, [isValid, selectedZone, selectedArea, setLocation, router]);

  return (
    <main
      id="location-screen"
      className="flex min-h-screen flex-col bg-white px-6 pt-12 sm:items-center sm:pt-20"
    >
      <div className="w-full max-w-sm">
        {/* Illustration */}
        <div className="mb-8 flex justify-center">
          <div className="relative flex h-40 w-40 items-center justify-center">
            {/* Animated rings */}
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/5" style={{ animationDuration: "3s" }} />
            <div className="absolute inset-4 animate-ping rounded-full bg-primary/10" style={{ animationDuration: "3s", animationDelay: "0.5s" }} />

            {/* Map pin */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gray-lightest">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28 4C18 4 10 12 10 22C10 36 28 52 28 52C28 52 46 36 46 22C46 12 38 4 28 4Z"
                  fill="#53B175"
                  opacity="0.15"
                />
                <path
                  d="M28 8C20 8 14 14 14 22C14 34 28 48 28 48C28 48 42 34 42 22C42 14 36 8 28 8Z"
                  fill="#53B175"
                  opacity="0.3"
                />
                <path
                  d="M28 12C22 12 18 16 18 22C18 30 28 42 28 42C28 42 38 30 38 22C38 16 34 12 28 12Z"
                  fill="#53B175"
                />
                <circle cx="28" cy="22" r="5" fill="white" />
              </svg>
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-2 text-center text-2xl font-bold text-dark sm:text-3xl">
          Select Your Location
        </h1>
        <p className="mx-auto mb-10 max-w-xs text-center text-sm leading-relaxed text-gray sm:text-base">
          Switch on your location to stay in tune with what&apos;s happening in your area
        </p>

        {/* Zone */}
        <div className="mb-5 flex flex-col gap-2">
          <label htmlFor="zone-select" className="text-sm font-semibold text-gray-dark">
            Your Zone
          </label>
          <div className="relative">
            <select
              id="zone-select"
              value={selectedZone}
              onChange={handleZoneChange}
              className="w-full appearance-none rounded-xl border-2 border-gray-lighter bg-white px-4 py-4 pr-10 text-base text-dark outline-none transition-colors focus:border-primary"
            >
              <option value="">Select your zone</option>
              {ZONES.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
            {/* Dropdown chevron */}
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1 1L6 6L11 1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Area */}
        <div className="mb-10 flex flex-col gap-2">
          <label htmlFor="area-select" className="text-sm font-semibold text-gray-dark">
            Your Area
          </label>
          <div className="relative">
            <select
              id="area-select"
              value={selectedArea}
              onChange={handleAreaChange}
              disabled={!selectedZone}
              className="w-full appearance-none rounded-xl border-2 border-gray-lighter bg-white px-4 py-4 pr-10 text-base text-dark outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:bg-gray-lightest disabled:opacity-60"
            >
              <option value="">
                {selectedZone ? "Select your area" : "Select zone first"}
              </option>
              {availableAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1 1L6 6L11 1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Selected summary */}
        {isValid && (
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-primary/5 px-4 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#53B175" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-sm text-dark">
              <span className="font-semibold">{selectedArea}</span>, {selectedZone}
            </p>
          </div>
        )}

        {/* Submit */}
        <button
          id="location-submit-btn"
          type="button"
          onClick={handleSubmit}
          disabled={!isValid}
          className="w-full rounded-[18px] bg-primary px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Submit
        </button>
      </div>
    </main>
  );
}
