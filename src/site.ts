export const campus = {
  email: "hello@oakcitychurch.com.au",
  addressLines: ["Blacktown West Public School", "Lancaster Street", "Blacktown NSW"],
  maps: "https://maps.app.goo.gl/MofbdFJQPPzdeAq79",
  mapEmbed:
    "https://maps.google.com/maps?q=Blacktown%20West%20Public%20School%20Lancaster%20Street%20Blacktown&z=16&output=embed",
  facebook: "https://www.facebook.com/oakcitychurch",
  instagram: "https://www.instagram.com/oakcitychurchblacktown/",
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
  congregation: "/photos/congregation.jpg",
  youth: "/photos/youth.jpg",
  kids: "/photos/kids.jpg",
  pastors: "/photos/pastors.jpg",
  hall: "/photos/hall.jpg",
  band: "/photos/band.jpg",
  holdingHands: "/photos/holding-hands.jpg",
  handsRaised: "/photos/hands-raised.jpg",
  conversation: "/photos/conversation.jpg",
  welcome: "/photos/welcome.jpg",
  imNew: "/photos/im-new.jpg",
  worshipTeam: "/photos/worship-team.jpg",
  armAround: "/photos/arm-around.jpg",
  gathered: "/photos/gathered.jpg",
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
