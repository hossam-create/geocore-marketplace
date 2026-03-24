import { Link } from "wouter";
import { Facebook, Twitter } from "lucide-react";

const FOOTER_COLS = [
  {
    title: "Buy",
    links: [
      { label: "Registration", href: "/register" },
      { label: "Bidding & buying help", href: "/auctions" },
      { label: "Stores", href: "/stores" },
      { label: "Seasonal sales & events", href: "/listings" },
      { label: "GeoCore Gift Cards", href: "#" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "Start selling", href: "/sell" },
      { label: "How to sell", href: "/sell" },
      { label: "Business sellers", href: "/stores" },
      { label: "Seller center", href: "/dashboard" },
      { label: "Affiliates", href: "#" },
    ],
  },
  {
    title: "Tools & apps",
    links: [
      { label: "AI Search", href: "/search" },
      { label: "Mobile app", href: "#" },
      { label: "Security center", href: "#" },
      { label: "Site map", href: "/listings" },
    ],
  },
  {
    title: "About GeoCore",
    links: [
      { label: "Company info", href: "#" },
      { label: "News", href: "#" },
      { label: "Investors", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Diversity & Inclusion", href: "#" },
      { label: "Advertise with us", href: "#" },
      { label: "Policies", href: "#" },
    ],
  },
  {
    title: "Help & Contact",
    links: [
      { label: "Seller Center", href: "/dashboard" },
      { label: "Contact Us", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Money Back Guarantee", href: "#" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Announcements", href: "#" },
      { label: "Community forum", href: "#" },
      { label: "GeoCore for Business", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#f7f7f7] border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Main columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-10">
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-gray-900 mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-[#0071CE] hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stay connected + Sites row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-gray-200">
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-3">Stay connected</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#0071CE] transition-colors font-medium"
              >
                <Facebook size={18} className="text-blue-600" /> Facebook
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#0071CE] transition-colors font-medium"
              >
                <Twitter size={18} className="text-sky-500" /> X (Twitter)
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-900">GeoCore Sites:</span>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0071CE]">
              <option>🇦🇪 United Arab Emirates</option>
              <option>🇸🇦 Saudi Arabia</option>
              <option>🇰🇼 Kuwait</option>
              <option>🇶🇦 Qatar</option>
              <option>🇧🇭 Bahrain</option>
              <option>🇴🇲 Oman</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} GeoCore Inc. All rights reserved. · GCC Marketplace</span>
          <div className="flex gap-4 flex-wrap justify-center">
            {["Accessibility", "User Agreement", "Privacy", "Cookies", "Contact Us"].map((t) => (
              <a key={t} href="#" className="hover:text-[#0071CE] hover:underline transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
