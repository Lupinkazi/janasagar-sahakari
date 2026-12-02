export type NavSubItem = { label: string; slug: string };

export type NavPage = {
  id: string;
  label: string;
  path: string;
  subItems?: readonly NavSubItem[];
  /** Sub-items still render as page sections, but are left out of the header menus. */
  hideSubItemsInNav?: boolean;
};

export const slogan = "थोपा थोपाले बन्छ सागर, सहकारीमा रोजौं जनसागर";
// TODO: replace with the cooperative's own account URLs.
export const socialLinks = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1E1jFYhxKM/" },
] as const;

export const orgName = "जनसागर बचत तथा ऋण सहकारी संस्था लि.";

export const navPages: readonly NavPage[] = [
  { id: "home", label: "गृहपृष्ठ", path: "/" },
  {
    id: "introduction",
    label: "हाम्रो परिचय",
    path: "/about",
    subItems: [
      { label: "लक्ष्य", slug: "goal" },
      { label: "उद्देश्य", slug: "objectives" },
    ],
  },
  {
    id: "savings",
    label: "बचत योजना",
    path: "/savings",
  },
  {
    id: "management",
    label: "सञ्चालक",
    path: "/management",
    hideSubItemsInNav: true,
    subItems: [
      { label: "सञ्चालक समिति", slug: "board" },
      { label: "सल्लाहकार", slug: "advisors" },
      { label: "लेखा सुपरिवेक्षण समिति", slug: "audit" },
      { label: "ऋण उप-समिति", slug: "loan" },
      { label: "शिक्षा उप-समिति", slug: "education" },
      { label: "महिला उप-समिति", slug: "women" },
      { label: "धितो मुल्यान उप-समिति", slug: "collateral" },
      { label: "संस्थामा कार्यरत कर्मचारीहरू", slug: "staff" },
    ],
  },
  { id: "testimonials", label: "अभिव्यक्ति", path: "/suggestions" },
  { id: "forms", label: "केवाईएम  फाराम", path: "/forms" },
  { id: "gallery", label: "ग्यालरी", path: "/gallery" },
  {
    id: "knowledge",
    label: "सूचना",
    path: "/notices",
    subItems: [
      { label: "सहकारी अपडेट", slug: "sahakari-update" },
    ],
  },
  { id: "contact", label: "सम्पर्क", path: "/contact" },
];

export function getPage(id: string): NavPage {
  const page = navPages.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown page: ${id}`);
  return page;
}

export const introParagraphs = [
  "सहकारीका मूल्य, मान्यता र सिद्धान्तका आधारमा सदस्यहरुमा छरिएर रहेको श्रम, पूँजी र सीपलाई अधिकतम परिचालन गरी सदस्यहरुको आर्थिक, सामाजिक तथा सांस्कृतिक विकासको लागि सहकारी ऐन, २०७४ को दफा १२ को उपदफा (१) ले दिएको अधिकार प्रयोग गरी जनसागर बचत तथा ऋण सहकारी संस्था लि. को स्थापना गरिएको हो। प्रत्येक सबैका लागि र सबै प्रत्येकका लागि भन्ने सहकारीको मूल सिद्धान्तलाई आत्मसात गर्दै सदस्यहरुको आवश्यकता र आर्थिक सुदृढीकरणप्रति केन्द्रित रही समुदायको दिगो विकास र देशमा व्याप्त गरिबी उन्मूलन गराउन यस सहकारी कोसेढुङ्गा सावित हुने आशा गरिएको छ।",
  "बचत भविष्य हो भने आम्दानी वर्तमान हो। वर्तमानको उचित कार्यले भविष्य उज्ज्वल बनाउँछ। आजको आम्दानीलाई सहीरुपमा व्यवस्थित गर्न सके आफू र आफूसँग आश्रित परिवारको भविष्य सुनिश्चित गर्न सकिन्छ। तसर्थ आर्जन गर्नुमात्र मानिसको लक्ष्य नभई बचत गर्नु महत्वपूर्ण पक्ष हो। बचतको सही परिभाषासँगै हामी यहाँहरुलाई बचतमा प्रोत्साहन गर्न चाहन्छौं, आवश्यकतामा साथ दिन्छौं साथै सदस्यहरुलाई क्रियाशील भई काम गर्न उत्प्रेरणा जगाउँछौं।",
  "सोही अनुरुप वित्तीय क्षेत्रका अनुभवी सञ्चालकहरु, कुशल व्यवस्थापक, सम्बन्धित क्षेत्रका अनुभवी व्यक्तित्वहरु साथै परिश्रमी, सिर्जनशील उद्यमीहरुको प्रत्यक्ष संलग्नतामा सञ्चालित यस संस्था सहकारी क्षेत्रमा एक उल्लेखनीय संस्था हुने आशा राखिएको छ।",
];

export const objectivesList = [
  "मितव्ययिताको भावना जागृत गराई स-साना पूँजीको नियमित बचत गर्ने बानीको विकास गर्दै छरिएर रहेका राष्ट्रिय पूँजीको उपयोग बढाउने।",
  "आर्थिक रूपान्तरणको परिकल्पनाको साथमा उत्पादनशील क्षेत्र जडिबुटीको प्रशोधन तथा बिक्री केन्द्र, उद्योग, व्यापार, व्यवसाय स्थापना गरी शेयर सदस्यहरुलाई सहज रुपमा गुणस्तरीय सेवा प्रदान गर्ने।",
  "प्राथमिक आवश्यकता र आयआर्जन क्षमताको पहिचान गरी उत्पादनशील र आयमूलक क्षेत्रमा लगानी प्रवर्द्धन गर्ने।",
  "सदस्यहरुको व्यक्तिगत एवं सामूहिक क्षमता अभिवृद्धि गरी स्वावलम्बी एवं आत्मनिर्भर समाजको निर्माणमा योगदान पुर्‍याउने।",
  "सहकारीको मूल मन्त्रलाई आत्मसात गर्दै स्थानीय, क्षेत्रीय, राष्ट्रिय र अन्तर्राष्ट्रिय संगठनहरूसँग आबद्ध गरी सहकारी अभियानलाई सुदृढ बनाउने।",
  "देशलाई आर्थिक समृद्धितिर डोर्‍याउन एक अग्रणी भूमिका निर्वाह गर्ने।",
];