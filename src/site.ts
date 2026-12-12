export const campus = {
  email: "hello@oakcitychurch.com.au",
  addressLines: ["Blacktown West Public School", "Lancaster Street", "Blacktown NSW"],
  maps: "https://maps.app.goo.gl/MofbdFJQPPzdeAq79",
  mapEmbed:
    "https://maps.google.com/maps?q=Blacktown%20West%20Public%20School%20Lancaster%20Street%20Blacktown&z=16&output=embed",
  tavern: {
    name: "Blacktown Tavern",
    address: "81 Kildare Road, Blacktown NSW",
    maps: "https://www.google.com/maps/search/?api=1&query=Blacktown+Tavern+81+Kildare+Road+Blacktown",
    mapEmbed:
      "https://maps.google.com/maps?q=Blacktown%20Tavern%2081%20Kildare%20Road%20Blacktown&z=16&output=embed",
  },
  carols: {
    when: "Sunday 6 December",
    time: "3pm",
    instagram: "https://www.instagram.com/p/DgHXlUqjMe0/",
  },
  facebook: "https://www.facebook.com/oakcitychurch",
  instagram: "https://www.instagram.com/crosswayoakcity/",
  youtube: "https://www.youtube.com/@oakcitychurch",
  youthInstagram: "https://www.instagram.com/oak.youth",
} as const;

export const nav = [
  { to: "/sundays", label: "Sundays" },
  { to: "/new", label: "New here" },
  { to: "/story", label: "Our story" },
  { to: "/kids", label: "Kids" },
  { to: "/youth", label: "Youth" },
  { to: "/whats-on", label: "What's on" },
] as const;

export const photos = {
  worship: "/photos/worship.jpg",
  youth: "/photos/youth.jpg",
  kids: "/photos/kids.jpg",
  pastors: "/photos/pastors.jpg",
} as const;

export type Gathering = {
  id: string;
  title: string;
  when: string;
  detail: string;
  href: string;
};

export function gatherings(): Gathering[] {
  return [
    {
      id: "worship",
      title: "Service",
      when: "Sundays",
      detail:
        "10am at Blacktown West Public School. Coffee from 9:40am. Kids runs during the service, for toddlers through Year 6.",
      href: "/sundays",
    },
    {
      id: "carols",
      title: "Pub carols",
      when: "Sunday 6 December",
      detail: "3pm at Blacktown Tavern, 81 Kildare Road.",
      href: "/#carols",
    },
    {
      id: "youth",
      title: "Youth",
      when: "School term",
      detail: "Weekly, 6:30–8:15pm in the Community Room at Westpoint, Blacktown.",
      href: "/youth",
    },
    {
      id: "lifegroups",
      title: "LifeGroups",
      when: "Through the week",
      detail: "Small groups across the week. Reach out if you’d like to join one.",
      href: "/whats-on#lifegroups",
    },
  ];
}
