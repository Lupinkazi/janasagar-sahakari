export type RatePlan = {
  id: string;
  name: string;
  label: string;
  defaultRate: string;
  kind: "savings" | "loans";
};

export const ratePlans: RatePlan[] = [
  { id: "savings-senior", name: "Senior citizen savings", label: "१. ज्येष्ठ नागरिक बचत", defaultRate: "5-7", kind: "savings" },
  { id: "savings-child-future", name: "Child future savings", label: "२. बाल भविष्य बचत", defaultRate: "4.50-6", kind: "savings" },
  { id: "savings-child", name: "Child savings", label: "३. बाल बचत", defaultRate: "4.50-6", kind: "savings" },
  { id: "savings-special", name: "Janasagar special savings", label: "४. जनसागर विशेष बचत", defaultRate: "2.25-4", kind: "savings" },
  { id: "savings-shareholder", name: "Regular shareholder savings", label: "५. शेयर सदस्य नियमित बचत", defaultRate: "3.50-6", kind: "savings" },
  { id: "savings-social", name: "Social responsibility fund", label: "६. जनसागर सामाजिक उत्तरदायित्व कोष", defaultRate: "3-4", kind: "savings" },
  { id: "savings-employee", name: "Employee savings", label: "७. कर्मचारी बचत", defaultRate: "2-4", kind: "savings" },
  { id: "savings-business", name: "Business savings", label: "८. व्यवसाय बचत", defaultRate: "1-3", kind: "savings" },
  { id: "savings-ordinary", name: "Ordinary savings", label: "९. साधारण बचत", defaultRate: "2-6", kind: "savings" },
  { id: "savings-piggy-bank", name: "Piggy bank savings", label: "१०. खुत्रुके बचत", defaultRate: "3-4", kind: "savings" },
  { id: "savings-recurring", name: "Recurring savings", label: "११. क्रमिक बचत", defaultRate: "4-6.5", kind: "savings" },
  { id: "savings-regular-recurring", name: "Regular recurring savings (daily or monthly)", label: "१२. नियमित क्रमिक बचत (दैनिक, मासिक)", defaultRate: "6-10", kind: "savings" },
  { id: "savings-fixed-6m", name: "Fixed deposit · 6 months", label: "१३. आवधिक बचत ६ महिने", defaultRate: "7-5", kind: "savings" },
  { id: "savings-fixed-1y", name: "Fixed deposit · 1 year", label: "१४. आवधिक बचत १ वर्ष", defaultRate: "5-9.5", kind: "savings" },
  { id: "savings-fixed-2y", name: "Fixed deposit · 2 years", label: "१५. आवधिक बचत २ वर्ष", defaultRate: "5-10", kind: "savings" },
  { id: "savings-fixed-3y", name: "Fixed deposit · 3 years or more", label: "१६. आवधिक बचत ३ वर्ष वा सो भन्दा बढी", defaultRate: "5-12", kind: "savings" },
  { id: "loans-agriculture", name: "Agriculture and livestock loan", label: "१. कृषि तथा पशुपालन कर्जा", defaultRate: "11.5", kind: "loans" },
  { id: "loans-entrepreneur", name: "New entrepreneur loan", label: "२. नवउद्यमी कर्जा", defaultRate: "13.25", kind: "loans" },
  { id: "loans-small-business", name: "Small business loan", label: "३. साना व्यवसायिक कर्जा", defaultRate: "13.25", kind: "loans" },
  { id: "loans-property", name: "Real estate loan", label: "४. घरजग्गा कर्जा", defaultRate: "11.25", kind: "loans" },
  { id: "loans-medical", name: "Medical loan", label: "५. स्वास्थ्योपचार सापटी कर्जा", defaultRate: "11.25", kind: "loans" },
  { id: "loans-education", name: "Education loan", label: "६. शैक्षिक कर्जा", defaultRate: "13.25", kind: "loans" },
  { id: "loans-vehicle", name: "Vehicle purchase loan", label: "७. सवारी साधन खरिद कर्जा", defaultRate: "11.25", kind: "loans" },
  { id: "loans-business", name: "Business loan", label: "८. व्यवसायिक कर्जा", defaultRate: "12.5", kind: "loans" },
  { id: "loans-daily", name: "Daily savings loan", label: "९. दैनिक बचत कर्जा", defaultRate: "12.5", kind: "loans" },
  { id: "loans-employee", name: "Employee concession loan", label: "१०. कर्मचारी सहुलियत कर्जा", defaultRate: "11.5", kind: "loans" },
  { id: "loans-personal", name: "Personal guarantee loan", label: "११. व्यक्तिगत जमानत कर्जा", defaultRate: "12.5", kind: "loans" },
  { id: "loans-group", name: "Group guarantee loan", label: "१२. सामूहिक जमानी कर्जा", defaultRate: "13.5", kind: "loans" },
  { id: "loans-short-term", name: "Short-term loan", label: "१३. अल्पकालीन कर्जा", defaultRate: "13.5", kind: "loans" },
  { id: "loans-shares", name: "Share-backed loan", label: "१४. शेयर धितो कर्जा", defaultRate: "11.25", kind: "loans" },
  { id: "loans-women", name: "Women entrepreneur loan", label: "१५. महिला उद्यमी कर्जा", defaultRate: "13.5", kind: "loans" },
  { id: "loans-deposit", name: "Fixed deposit-backed loan", label: "१६. आवधिक बचत धितो कर्जा", defaultRate: "3", kind: "loans" },
];

export function displayRate(id: string, rate: string) {
  const digits = rate.replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]).replace("-", "–");
  return (id === "loans-deposit" ? "बचतको ब्याजदर + " : "") + digits + "%";
}

export type PublishedRate = RatePlan & { rate: string; revision: number };
