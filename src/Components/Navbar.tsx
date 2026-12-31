import { useState, type ReactNode, useEffect } from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.png";
import pin from "../assets/pin icon.svg";

type Place = {
  city: string | null;
  state: string | null;
};

type LocationState = {
  latitude: number;
  longitude: number;
} | null;

type links = {
  display: string;
  href: string;
}

const LANGUAGES = [
  { code: "EN" },
  { code: "HI" },
];

// Joins class names and skips falsy values.
// Always write full class names ("bg-brand"), never build them from
// fragments (`bg-${name}`): Tailwind only generates classes it can find as
// complete strings in your source.
const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint";

const linkClasses = cn(
  "shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 font-sans text-sm font-semibold",
  "text-mint transition-colors duration-300 hover:bg-mint hover:text-brand",
  focusRing
);

var currentLanguage =
  window.location.pathname.toLowerCase() === "#hi" ? "HI" : "EN";

function Navbar() {
  const [location, setLocation] = useState<LocationState>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation("navbar");
  const [place, setPlace] = useState<Place>({
    city: null,
    state: null,
  });
  const switchLanguage = (language: "en" | "hi") => {
    i18n.changeLanguage(language);
    window.history.pushState({}, "", `#${language}`);
    currentLanguage = language.toUpperCase();
  };

  const NAV_LINKS: links[] = [
    { display: t("dashboard"), href: "/dashboard" },
    { display: t("cropAdvisor"), href: "/cropAdvisor" },
    { display: t("cropDoctor"), href: "/cropDoctor" },
    { display: t("smartIrrigation"), href: "/smartIrrigation" },
    { display: t("markets"), href: "/markets" },
    { display: t("pestAndWeed"), href: "/pestAndWeed" },
    { display: t("calendar"), href: "/calendar" },
  ];

  function NavLinks({ onNavigate }: { onNavigate?: () => void }): ReactNode {
    return (
      <>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={linkClasses}
          >
            {link.display}
          </a>
        ))}
      </>
    );
  }

  useEffect(() => {
    if (!navigator.geolocation) {
      console.warn("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
      },
      (error) => {
        console.error("Location unavailable:", error.message);
      }
    );
  }, []);

  useEffect(() => {
    if (!location) return;

    const getPlaceName = async () => {
      const params = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        localityLanguage: "en",
      });

      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`
      );

      if (!response.ok) {
        throw new Error("Reverse-geocoding request failed");
      }

      const data = await response.json();

      setPlace({
        city: data.city || data.locality || data.principalSubdivision || null,
        state: data.principalSubdivision || data.region || null,
      });
    };

    getPlaceName().catch((error) => {
      console.error("Could not determine place:", error);
    });
  }, [location]);


  return (
    <nav className="relative flex items-center justify-between rounded-b-[30px] bg-brand p-4 shadow-md xl:p-7">
      {/* Logo */}
      <div className="flex-1">
        <a
          href="/"
          className={cn(
            "ml-1 flex w-fit items-center gap-2.5 rounded-lg text-white sm:ml-4",
            focusRing
          )}
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-[25%] bg-mint">
            <img src={logo} alt="Agronomy Logo" className="size-8" />
          </div>
          <div className="flex flex-col items-start justify-center">
            <h3 className="font-bree text-[30px] font-normal">{t("agronomy")}</h3>
            <h6 className="font-sans text-[15px] font-normal tracking-[0.7px]">
              {t("smartFarming")}
            </h6>
          </div>
        </a>
      </div>

      {/* Desktop links */}
      <div className="hidden flex-1 items-left gap-2 whitespace-nowrap xl:flex">
        <NavLinks />
      </div>

      {/* Location, language switch, mobile menu button */}
      <div className="flex flex-1 items-center justify-end gap-2.5">
        <h4 className="hidden items-center rounded-lg bg-mint-light p-2 font-sans text-[13px] font-normal text-brand-dark sm:flex">
          <img src={pin} alt="Pin Icon" className="mr-2 size-4" />
          {place.city && place.state
            ? `${place.city}, ${place.state}`
            : "Getting location..."}
        </h4>

        <div className="flex gap-1 rounded-lg bg-cream p-1">
          {LANGUAGES.map(({ code }) => {
            const isActive = code === currentLanguage;
            return (
              <button
                key={code}
                onClick={() => switchLanguage(code as "en" | "hi")}
                className={cn(
                  "rounded-md px-2.5 py-1.5 font-sans text-[13px] font-normal transition-colors duration-300",
                  isActive
                    ? "bg-brand text-white"
                    : "text-muted hover:bg-brand hover:text-white",
                  "focus-visible:outline-2 focus-visible:outline-brand"
                )}
              >
                {code}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className={cn(
            "rounded-lg p-2 text-mint transition-colors duration-300 hover:bg-mint hover:text-brand xl:hidden",
            focusRing
          )}
        >
          <svg
            className="size-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "absolute inset-x-0 top-full z-50 flex-col gap-1 rounded-b-[30px] bg-brand px-4 pb-6 pt-2 shadow-md xl:hidden",
          menuOpen ? "flex" : "hidden"
        )}
      >
        <NavLinks onNavigate={() => setMenuOpen(false)} />
      </div>
    </nav>
  );
}

export default Navbar;
export type { LocationState };
export { currentLanguage };