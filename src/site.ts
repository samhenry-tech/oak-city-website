export const campus = {
  email: "oakcity@crossway.org.au",
  youthEmail: "jordan.wass@crossway.org.au",
  addressLines: ["Blacktown West Public School", "Lancaster Street", "Blacktown NSW"],
  maps: "https://maps.app.goo.gl/MofbdFJQPPzdeAq79",
  mapEmbed:
    "https://maps.google.com/maps?q=Blacktown%20West%20Public%20School%20Lancaster%20Street%20Blacktown&z=16&output=embed",
  facebook: "https://www.facebook.com/oakcitychurch",
  instagram: "https://www.instagram.com/crosswayoakcity/",
  youthInstagram: "https://www.instagram.com/oak.youth",
  youtube: "https://www.youtube.com/channel/UCrDpt8MBziJeAdcQRfP6Dig",
  pushpay:
    "https://pushpay.com/g/crossway?fnd=sUOh40rlan9GL5Ctg9DdEQ&fndv=Lock&lang=en&src=pcgl",
  childSafety: "https://www.crossway.org.au/about-us/child-safety/",
  privacy: "https://www.crossway.org.au/legal-and-privacy/",
  crossway: "https://www.crossway.org.au/",
  prayerEvent: "https://www.crossway.org.au/event/714pm-prayer-meeting-zoom/",
  giving: {
    fund: "Crossway General Fund (including Missions)",
    abn: "26 318 801 524",
    bsb: "083 191",
    account: "60-914-8267",
  },
} as const;

export const nav = [
  { to: "/sundays", label: "Sundays" },
  { to: "/new", label: "New here" },
  { to: "/story", label: "Our story" },
  { to: "/kids", label: "Kids" },
  { to: "/youth", label: "Youth" },
  { to: "/whats-on", label: "What's on" },
  { to: "/give", label: "Give" },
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

function nextWeekday(weekday: number, from: Date): Date {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const delta = (weekday - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + delta);
  return date;
}

function formatLong(date: Date): string {
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function gatherings(now = new Date()): Gathering[] {
  const sunday = formatLong(nextWeekday(0, now));
  const tuesday = formatLong(nextWeekday(2, now));

  return [
    {
      id: "worship",
      title: "Worship",
      when: sunday,
      detail: "10am at Blacktown West Public School. Coffee from 9:40am.",
      href: "/sundays",
    },
    {
      id: "kids",
      title: "Crossway Kids",
      when: sunday,
      detail: "During the 10am service, for babies through grade 6.",
      href: "/kids",
    },
    {
      id: "youth",
      title: "Youth",
      when: "School term",
      detail: "Weekly, 6:30–8:15pm in the Community Room at Westpoint, Blacktown.",
      href: "/youth",
    },
    {
      id: "prayer",
      title: "7:14pm Prayer",
      when: tuesday,
      detail: "Tuesday evening on Zoom, praying with the wider Crossway family.",
      href: "/whats-on#prayer",
    },
  ];
}
