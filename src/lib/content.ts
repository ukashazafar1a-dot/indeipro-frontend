export const teamCards = [
  {
    name: "Jonny Gomes",
    bio: "Jonny Gomes is a professional baseball coach and former MLB outfielder. Gomes played 13 seasons in Major League Baseball for the Tampa Bay Devil Rays, Cincinnati Reds, Washington Nationals, Oakland Athletics, Boston Red Sox, Atlanta Braves, and Kansas City Royals. He is a two-time World Series champion with the Boston Red Sox and Kansas City Royals, as well as the 2012 recipient of the Dave Stewart Community Service Award. Gomes’ approach to agenting is simple: “Protect my guys and win.”",
  },
  {
    name: "Joe Poletto",
    bio: "Joe Poletto is a media executive whose work has brought him to the forefront of the television, Internet, music, and entertainment industries. In 2005, Poletto founded Indie Global, a media, advertising, and technology company. In 2019, he founded Asterlight, an independent production company focused on developing nonfiction and scripted projects. Poletto is also the Founder and Chairman of NorCal Oaks, a charitable organization dedicated to developing young baseball and softball players.",
  },
] as const;

export const services = [
  "Contract Negotiations",
  "Draft Management",
  "Marketing",
  "Branding",
  "Endorsements",
  "PR + Media",
  "Concierge Services",
] as const;

export const marketingServices = [
  "All Deals",
  "Corporate Endorsements",
  "Branding",
  "Social Media",
  "Appearances",
  "Event Management",
] as const;

export const facilityFeatures = [
  "Batting cages",
  "HitTrax technology",
  "Pitching machines",
  "Tee stations",
  "Portable pitching mounds",
  "Infield area",
] as const;

/** Site media hosted on this Next app (migrated off WordPress /wp-content) */
export const images = {
  logo: "/media/logo.png",
  logoMark: "/media/logo-mark.png",
  newsHero: "/media/news-hero.jpg",
  facilityHero: "/media/news-hero.jpg",
  facility1: "/media/facility.jpg",
  facility2: "/media/facility.jpg",
  facility3: "/media/facility.jpg",
  mattKing: "/media/matt-king.png",
  johnGarcia: "/media/john-garcia.png",
  marketingHero: "/media/news-hero.jpg",
  draftHero: "/media/news-hero.jpg",
  contactHero:
    "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=1600&q=80",
} as const;
