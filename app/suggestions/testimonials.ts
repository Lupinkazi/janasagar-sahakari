import { committeeMembers } from "../management/members";
import { getPage } from "../site-data";
import type { ScrollReelTestimonial } from "./ScrollReelTestimonials";

// Two people from each of the first seven committees, with sample quotes.
// Placeholder text: confirm wording with each person before publishing.
const picks: { committee: string; name: string; quote: string }[] = [
  {
    committee: "board",
    name: "डोलराज बस्याल",
    quote:
      "जनसागर सहकारी सदस्यहरूको साझा भरोसामा उभिएको संस्था हो। हरेक निर्णयमा पारदर्शिता र सदस्यको हितलाई हामीले सधैं पहिलो प्राथमिकता दिएका छौं।",
  },
  {
    committee: "board",
    name: "रूपनारायण श्रेष्ठ",
    quote:
      "सानो बचतबाट सुरु भएको यो यात्रा आज धेरै परिवारको आर्थिक आधार बनेको देख्दा गर्व लाग्छ। सहकारीको शक्ति भनेकै एकता हो।",
  },
  {
    committee: "advisors",
    name: "आशा ओझा दाहाल",
    quote:
      "सहकारीले नाफाभन्दा सेवालाई अगाडि राख्नुपर्छ भन्ने मान्यता यहाँ जीवित छ। सल्लाहकारको रूपमा यो संस्थासँग जोडिन पाउनु मेरो लागि सम्मान हो।",
  },
  {
    committee: "advisors",
    name: "राजेन्द्र राज कँडेल",
    quote:
      "समयमै सही सल्लाह र अनुशासित व्यवस्थापनले संस्थालाई दिगो बनाउँछ। जनसागरले यही बाटो रोजेको छ र सदस्यहरूले त्यसको फल पाइरहेका छन्।",
  },
  {
    committee: "audit",
    name: "विष्णु सुवेदी",
    quote:
      "सदस्यको एक-एक रुपैयाँको हिसाब स्पष्ट हुनुपर्छ। नियमित लेखा सुपरिवेक्षणले नै सहकारीप्रतिको विश्वास बलियो बनाएको छ।",
  },
  {
    committee: "audit",
    name: "केशव अर्याल",
    quote:
      "खुला हिसाब र जिम्मेवार कारोबार यस संस्थाको पहिचान हो। हामी हरेक वर्ष अझ पारदर्शी बन्ने प्रयास गर्छौं।",
  },
  {
    committee: "loan",
    name: "सुजन बाबु भट्ट",
    quote:
      "सदस्यको आवश्यकता बुझेर सहज र छिटो ऋण उपलब्ध गराउनु हाम्रो लक्ष्य हो। साना व्यवसायलाई अघि बढ्न सघाउन पाउँदा खुसी लाग्छ।",
  },
  {
    committee: "loan",
    name: "प्रकाश बुढाथोकी",
    quote:
      "ऋण दिएपछि त्यसको सदुपयोग भएको सुनिश्चित गर्नु पनि हाम्रो जिम्मेवारी हो। यसैले सदस्य र संस्था दुवै सुरक्षित रहन्छन्।",
  },
  {
    committee: "education",
    name: "कोपिला लामिछाने",
    quote:
      "सहकारी शिक्षाले सदस्यलाई आफ्नो अधिकार र कर्तव्य दुवै बुझ्न मद्दत गर्छ। तालिम र सचेतना कार्यक्रममा सदस्यहरूको उत्साह देख्दा प्रेरणा मिल्छ।",
  },
  {
    committee: "education",
    name: "मुना थापा मगर",
    quote:
      "बचतको बानी सानैदेखि बसाल्नुपर्छ। हामी नयाँ पुस्तालाई वित्तीय साक्षरतासँग जोड्न निरन्तर लागिरहेका छौं।",
  },
  {
    committee: "women",
    name: "सम्झना दाहाल",
    quote:
      "महिलाहरू आर्थिक रूपमा आत्मनिर्भर हुँदा पूरै परिवार बलियो हुन्छ। जनसागरले धेरै दिदीबहिनीलाई आफ्नै व्यवसाय सुरु गर्ने हिम्मत दिएको छ।",
  },
  {
    committee: "women",
    name: "सुशीला अधिकारी",
    quote:
      "यहाँ हरेक महिला सदस्यको आवाज सुनिन्छ। सँगै बचत गर्ने, सँगै अघि बढ्ने भावना नै हाम्रो सबैभन्दा ठूलो पुँजी हो।",
  },
  {
    committee: "collateral",
    name: "नारायणमान सिंह डंगोल",
    quote:
      "धितोको निष्पक्ष र यथार्थ मूल्याङ्कनले सदस्य र संस्था दुवैको हित सुरक्षित राख्छ। हामी हरेक मूल्याङ्कनमा इमानदारी कायम राख्छौं।",
  },
  {
    committee: "collateral",
    name: "सागर भट्ट",
    quote:
      "सही मूल्याङ्कनले सदस्यलाई उचित ऋण पाउन सहज बनाउँछ। छिटो, स्पष्ट र भरपर्दो सेवा दिनु हाम्रो प्रतिबद्धता हो।",
  },
];

const committeeLabels = new Map(
  (getPage("management").subItems ?? []).map((s) => [s.slug, s.label]),
);

export const testimonials: ScrollReelTestimonial[] = picks.map(({ committee, name, quote }) => {
  const member = committeeMembers[committee]?.find((m) => m.name === name);
  if (!member) throw new Error(`Testimonial member not found: ${committee}/${name}`);
  const label = committeeLabels.get(committee) ?? "";
  const role = member.position ? `${member.position}, ${label}` : label;
  return { quote, author: `${name} · ${role}`, image: member.src, alt: name };
});
