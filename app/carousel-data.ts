export type CarouselItem = {
  id: number;
  image: string;
  title: string;
  description: string;
  /** Extra lines shown under the description (vertical variant only). */
  details?: readonly string[];
};

export const homeCarouselItems: CarouselItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&h=1200&fit=crop",
    title: "वार्षिक साधारण सभा",
    description: "हाम्रो संस्थाको वार्षिक साधारण सभा मिति २०८१ मा सम्पन्न हुनेछ। सबै शेयर सदस्यहरूलाई उपस्थित हुन अनुरोध गरिन्छ।",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&h=1200&fit=crop",
    title: "नयाँ बचत योजना",
    description: "अब थप लचिलो बचत योजना सुरु गरिएको छ। नियमित बचतमा अत्यधिक ब्याज दर पाउनुहोस्।",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=1200&fit=crop",
    title: "ऋण सुविधा",
    description: "व्यवसाय, घर निर्माण र शिक्षाको लागि सुलभ ऋण उपलब्ध छ। छिटो अनुमोदन र कम ब्याज दर।",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&h=1200&fit=crop",
    title: "मेम्बरशिप कार्यक्रम",
    description: "नयाँ सदस्यहरूको लागि विशेष छुट र सुविधाहरू। आजै सदस्य बन्नुहोस्।",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=1200&fit=crop",
    title: "शिक्षा कार्यक्रम",
    description: "सहकारी भूमिका बारे जनचेतना कार्यक्रम र आर्थिक साक्षरता तालिम।",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&h=1200&fit=crop",
    title: "सामाजिक गतिविधि",
    description: "हाम्रो संस्थाले सामाजिक क्षेत्रमा गरेका योगदान र भविष्यका योजनाहरू।",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1600&h=1200&fit=crop",
    title: "डिजिटल बैंकिङ",
    description: "अब मोबाइल र इन्टरनेट मार्फत सजिलै लेनदेन गर्नुहोस्।",
  },
];
