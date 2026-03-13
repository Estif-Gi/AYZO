import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Logo from "./Logo";
import { Link, NavLink } from "react-router-dom";
import { supabase } from "../lib/supabase";



export default function Footer() {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    async function fetchContact() {
      const { data, error } = await supabase
        .from("members")
        .select("phone, second_phone, address, instagram")
        .order("name")
        .limit(1);

      if (!error && data && data.length > 0) {
        setContact(data[0]);
      }
    }

    fetchContact();
  }, []);

  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="container-x py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-lg font-extrabold">SparePro Imports</div>
            <p className="mt-2 text-sm text-slate-400">
              Spare parts for excavators, tractors, graders and more. Fast sourcing, fitment support,
              and quality options (OEM / aftermarket).
            </p>
          </div>
          <div>
            <div className="text-sm font-bold text-slate-200">What we supply</div>
            <ul className="mt-2 space-y-2 text-sm text-slate-400">
              <li>Hydraulics (pumps, cylinders, hoses)</li>
              <li>Engine parts (filters, belts, sensors)</li>
              <li>Undercarriage (rollers, sprockets, tracks)</li>
              <li>Wear parts (blades, cutting edges)</li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-bold text-slate-200">Contact</div>
            <ul className="mt-2 space-y-2 text-sm text-slate-400">
              <li>
                📞{" "}
                {contact?.phone ?? "+251 911 654 984"}
                {contact?.second_phone && (
                  <>
                    <br />
                    <span className="pl-6">{contact.second_phone}</span>
                  </>
                )}
              </li>
              <li>
                <svg className="inline mr-2 h-5 w-5 align-middle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <defs>
                    <linearGradient id="igGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#igGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" stroke="url(#igGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="url(#igGrad)" />
                </svg>
                <a
                  href={
                    contact?.instagram ??
                    "https://www.instagram.com/fishassa?igsh=dnl3anhjNWE4bDl1"
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact me on Instagram
                </a>
              </li>
              <li className="flex">
                <MapPin color="blue" size={22} /> &nbsp;
                {contact?.address ?? "Addis Ababa"}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} SparePro Imports. All rights reserved.</div>
          <div className="flex gap-3">
            <span className="badge">OEM</span>
            <span className="badge">Aftermarket</span>
            <span className="badge">Fitment Support</span>
            <NavLink to="/login" className="badge"> <img src="/images/logo%203.png" alt="logo" className="w-9 h-9" /></NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
