import dayjs from "dayjs";
import { IGuestRequest, IRequestField, RequestKind, RequestStatus } from "@/types";

// SAMPLE DATA: invented guests on example.com, for the design review only. Labels are the ones of the website's forms.
const INBOX = {
  general: "info@dcvacations.com",
  reserve: "Reserve@dcvacations.com",
  guettaway: "Guettaway@dcvacations.com, info@guettaways.com",
  casa: "Casanizuc@dcvacations.com",
};

const RESERVE = "Diamond Club Reserve at Kanai";
const GUETTAWAY = "Guettaway a Diamond Club production";
const BLUE = "Casa Nizuc by DCV";
const YEAR_ROUND = "Casa Nizuc (Year Round)";
const WEDDING = "Wedding / Destination Event";

let sequence = 1000;

const build = (
  kind: RequestKind,
  daysAgo: number,
  status: RequestStatus,
  person: [name: string, phone: string],
  about: { experience: string; hotel?: string; inbox: string },
  fields: Record<string, string>,
  notes = ""
): IGuestRequest => {
  sequence += 1;
  const list: IRequestField[] = Object.entries(fields).map(([label, value]) => ({ label, value }));
  return {
    _id: String(sequence),
    requestCode: `RQ-${sequence}`,
    kind,
    status,
    fullName: person[0],
    email: `${person[0].toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
    phone: person[1],
    ...about,
    wantsCallback: fields.Callback === "Yes",
    fields: list,
    notes,
    createdAt: (daysAgo === 0
      ? dayjs().subtract((sequence % 10) * 17, "minute")
      : dayjs().subtract(daysAgo, "day").hour(9 + (sequence % 9)).minute((sequence * 7) % 60)
    ).toISOString(),
  };
};

const trip = (
  adults: number,
  children: number,
  rooms: number,
  childAges: string,
  callback: "Yes" | "No",
  referral: string,
  communityStyle: string,
  country: string,
  region: string,
  previousPrograms = ""
): Record<string, string> => ({
  Adults: String(adults),
  Children: String(children),
  Rooms: String(rooms),
  ...(childAges ? { "Child ages": childAges } : {}),
  "Connecting rooms": children > 2 ? "Yes" : "No",
  "Early arrival": rooms > 2 ? "Yes" : "No",
  "Previous guest": previousPrograms ? "Yes" : "No",
  ...(previousPrograms ? { "Previous programs": previousPrograms } : {}),
  Callback: callback,
  Referral: referral,
  "Community style": communityStyle,
  Country: country,
  "State / Region": region,
});

const reserve = (hotel: string) => ({ experience: RESERVE, hotel, inbox: INBOX.reserve });
const guettaway = (hotel: string) => ({ experience: GUETTAWAY, hotel, inbox: INBOX.guettaway });
const blue = { experience: BLUE, hotel: "Casa Nizuc", inbox: INBOX.casa };
const ST_REGIS = "The St. Regis Kanai";
const EDITION = "The Riviera Maya EDITION";
const WALDORF = "Waldorf Astoria Riviera Maya";
const HYATT = "Park Hyatt Riviera Maya";

export const SAMPLE_REQUESTS: IGuestRequest[] = [
  build("inquiry", 0, "new", ["Miriam Sample", "+1 555-0101"], reserve(ST_REGIS), trip(2, 4, 2, "3, 6, 9, 12", "Yes", "Returning Customer", "Modern Orthodox", "United States", "New York", "Passover 2025, EDITION")),
  build("inquiry", 0, "new", ["Daniel Example", "+1 555-0102"], guettaway(WALDORF), trip(4, 3, 3, "5, 8, 11", "No", "Passover Listings", "Yeshivish", "United States", "New Jersey")),
  build("proposal", 1, "new", ["Esther Placeholder", "+1 555-0104"], { experience: WEDDING, hotel: "Casa Nizuc", inbox: INBOX.casa }, { "Event type": "Wedding · Casa Nizuc", "Sent from": "Weddings & Events page (Explore & Inquiry)", "Preferred date": dayjs().add(8, "month").format("YYYY-MM-DD"), "Estimated guests": "220", Details: "Rooftop chuppah, dinner in the Grand Ballroom, and about 60 rooms for three nights." }),
  build("inquiry", 2, "contacted", ["Aaron Test", "+1 555-0105"], blue, trip(2, 2, 1, "7, 10", "Yes", "Instagram", "Sephardi", "Mexico", "Mexico City")),
  build("contact", 3, "contacted", ["Leah Sample", "+1 555-0106"], { experience: "Diamond Club Vacations", inbox: INBOX.general }, { Subject: "Group flights", Message: "Do you arrange group flights from New York for the Passover programs?" }),
  build("inquiry", 5, "quoted", ["Jonathan Example", "+1 555-0107"], reserve(EDITION), trip(6, 5, 4, "2, 4, 6, 9, 13", "Yes", "Totally Jewish Travel", "Modern Orthodox", "United States", "Florida"), "Offered two connecting suites and one Ocean View King."),
  build("inquiry", 6, "contacted", ["Sarah Demo", "+44 20 7946 0101"], { experience: YEAR_ROUND, inbox: INBOX.general }, trip(8, 0, 4, "", "No", "Google Search", "Ashkenazi", "United Kingdom", "London")),
  build("inquiry", 8, "reserved", ["Michael Placeholder", "+1 555-0109"], reserve(ST_REGIS), trip(2, 1, 1, "4", "No", "Returning Customer", "Modern Orthodox", "United States", "California", "Passover 2024 and 2025"), "Reservation form signed."),
  build("inquiry", 10, "contacted", ["Naomi Test", "+1 555-0110"], guettaway(HYATT), trip(4, 6, 3, "1, 3, 5, 7, 9, 12", "Yes", "Newspaper", "Chassidish", "United States", "New York")),
  build("proposal", 12, "quoted", ["David Sample", "+1 555-0111"], { experience: WEDDING, hotel: "Casa Nizuc", inbox: INBOX.casa }, { "Event type": "Bar / Bat Mitzvah · Casa Nizuc", "Preferred date": dayjs().add(5, "month").format("YYYY-MM-DD"), "Estimated guests": "90", Details: "Shabbat weekend with a Saturday night party." }),
  build("inquiry", 15, "reserved", ["Chana Example", "+1 555-0112"], guettaway(WALDORF), trip(2, 5, 2, "2, 4, 6, 8, 10", "No", "Email Blast", "Chabad", "Canada", "Ontario")),
  build("contact", 17, "closed", ["Isaac Demo", "+1 555-0113"], { experience: "Casa Nizuc by Diamond Club Vacations", inbox: INBOX.casa }, { Subject: "Physical room keys", Message: "Can we collect the Shabbat keys on Friday morning?" }),
  build("inquiry", 20, "quoted", ["Rebecca Placeholder", "+1 555-0114"], reserve(ST_REGIS), trip(5, 2, 3, "9, 15", "No", "Facebook", "Sephardi", "United States", "New York")),
  build("inquiry", 23, "closed", ["Samuel Test", "+1 555-0115"], blue, trip(2, 0, 1, "", "No", "Google Search", "Modern Orthodox", "United States", "Illinois"), "Dates did not work for the family."),
  build("inquiry", 27, "quoted", ["Hannah Sample", "+1 555-0116"], { experience: YEAR_ROUND, inbox: INBOX.general }, trip(12, 9, 7, "2 to 14", "Yes", "Other", "Modern Orthodox", "United States", "Maryland")),
  build("inquiry", 31, "reserved", ["Joseph Example", "+972 55-555-0117"], reserve(EDITION), trip(4, 0, 2, "", "No", "Instagram", "Ashkenazi", "Israel", "Tel Aviv")),
  build("inquiry", 36, "closed", ["Tamar Demo", "+1 555-0118"], guettaway(HYATT), trip(2, 3, 2, "3, 5, 8", "No", "Passover Listings", "Yeshivish", "United States", "New Jersey")),
  build("inquiry", 40, "reserved", ["Benjamin Placeholder", "+1 555-0119"], reserve(ST_REGIS), trip(2, 2, 2, "11, 14", "No", "Returning Customer", "Modern Orthodox", "United States", "New York", "Passover 2025")),
  build("proposal", 46, "closed", ["Yael Test", "+1 555-0120"], { experience: WEDDING, hotel: "Casa Nizuc", inbox: INBOX.casa }, { "Event type": "Corporate / Group Event · Casa Nizuc", "Estimated guests": "45", Details: "Three-day company retreat." }),
  build("inquiry", 52, "reserved", ["Adam Sample", "+1 555-0121"], guettaway(WALDORF), trip(6, 8, 5, "1 to 16", "No", "Newspaper", "Chassidish", "United States", "New York")),
];
