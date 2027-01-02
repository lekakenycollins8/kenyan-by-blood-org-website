// Brand colors and theme constants
export const BRAND_COLORS = {
  red: "#DC241f",
  green: "#006600",
  black: "#000000",
  white: "#FFFFFF",
};

// Navigation links
export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { 
    name: "Resources", 
    path: "#", 
    isDropdown: true,
    children: [
      { name: "Gallery", path: "/gallery" },
      { name: "Blog", path: "/blog" },
    ] 
  },
  { name: "Partner With Us", path: "/partners" },
  { name: "Contact", path: "/contact" },
];

// Social media links
export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1BJn28P8d2/",
    icon: "facebook",
  },
  {
    name: "Twitter",
    url: "https://x.com/kenyan_by_blood?t=c702FVM5ICYPpTQhtupYzQ&s=09",
    icon: "twitter",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/kenyanbybloodfoundation/",
    icon: "instagram",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/kenyanbybloodfoundation",
    icon: "linkedin",
  },
];

// Footer links grouped by category
export const FOOTER_LINKS = [
  {
    title: "About Us",
    links: [
      { name: "Our Story", path: "/about" },
      { name: "Team", path: "/about#team" },
      { name: "Testimonials", path: "/#testimonials" },
      { name: "Impact", path: "/#impact" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { name: "Donate Blood", path: "/bms" },
      { name: "Ways to Support", path: "/donate" },
      { name: "Volunteer", path: "/contact" },
      { name: "Partner With Us", path: "/partners" },
      { name: "Host A Drive", path: "/partners" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Gallery", path: "/gallery" },
      { name: "Blog", path: "/blog" },
      { name: "Blood Types", path: "#" },
      { name: "FAQs", path: "/about#faqs" },
      { name: "Donation Process", path: "#process" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", path: "/contact" },
      { name: "Report Issues", path: "/contact" },
      { name: "Donation Centers", path: "#" },
      { name: "Privacy Policy", path: "#" },
    ],
  },
];