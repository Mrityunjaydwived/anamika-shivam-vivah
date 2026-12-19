export interface CoupleInfo {
  brideNameHi: string;
  brideFullNameHi: string;
  groomNameHi: string;
  groomFullNameHi: string;
  weddingDateISO: string;
  weddingDateHi: string;
  tithiHi: string;
  cityHi: string;
  invitationGreetingHi: string;
  blessingQuoteHi: string;
}

export interface VenueItem {
  id: string;
  name: string;
  address: string;
  occasionHi: string;
  lat: number;
  lng: number;
  mapUrl: string;
  parkingNotes: string;
}

import { withBasePath } from "@/lib/assets";

export interface EventItem {
  id: string;
  titleHi: string;
  datetime: string;
  endDatetime: string;
  dateLabelHi: string;
  timeLabelHi: string;
  tithiHi: string;
  venueNameHi: string;
  dressCode: string;
  description: string;
  ritualMeaning: string;
  honoreesHi?: string[];
}

export interface TravelRoute {
  id: string;
  fromHi: string;
  distanceHi: string;
  durationHi: string;
}

export interface WeddingConfig {
  couple: CoupleInfo;
  assets: {
    ganeshMantraAudioUrl: string;
  };
  venues: VenueItem[];
  events: EventItem[];
  travelRoutes: TravelRoute[];
  coordinators: { nameHi: string; phone: string }[];
}

export const weddingConfig: WeddingConfig = {
  couple: {
    brideNameHi: "अनामिका शर्मा",
    brideFullNameHi: "आयुष्मती अनामिका शर्मा",
    groomNameHi: "शिवम त्रिपाठी",
    groomFullNameHi: "चिरंजीवी शिवम त्रिपाठी",
    weddingDateISO: "2027-01-29T20:00:00+05:30",
    weddingDateHi: "29 जनवरी 2027, शुक्रवार",
    tithiHi: "माघ कृष्ण सप्तमी, शुभ लग्न",
    cityHi: "त्योंथर, जिला रीवा (मध्य प्रदेश)",
    invitationGreetingHi: "सपरिवार सादर आमंत्रण — शुभ विवाह",
    blessingQuoteHi:
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  },
  assets: {
    ganeshMantraAudioUrl: withBasePath("/audio/ganesh-mantra.mp3"),
  },
  venues: [
    {
      id: "akshat-garden",
      name: "अक्षत मैरिज गार्डन",
      address: "त्योंथर, जिला रीवा, मध्य प्रदेश 486220",
      occasionHi: "शुभ तिलक (25 जनवरी) एवं शुभ विवाह (29 जनवरी रात्रि)",
      lat: 24.9896,
      lng: 81.6352,
      mapUrl: "https://maps.google.com/?q=Akshat+Marriage+Garden+Teonthar+Rewa+MP",
      parkingNotes:
        "मुख्य प्रवेश द्वार के पास विशाल पार्किंग एवं वरिष्ठ अतिथियों हेतु सुगम व्यवस्था उपलब्ध है।",
    },
    {
      id: "sharma-sadan",
      name: "शर्मा सदन",
      address: "वार्ड नं. 1, त्योंथर, जिला रीवा, मध्य प्रदेश 486220",
      occasionHi: "पावन जनेऊ संस्कार (29 जनवरी प्रातः)",
      lat: 24.9912,
      lng: 81.6334,
      mapUrl: "https://maps.google.com/?q=Sharma+Sadan+Ward+No+1+Teonthar+Rewa+MP",
      parkingNotes:
        "वार्ड नं. 1, त्योंथर स्थित पारिवारिक निवास पर प्रातःकालीन वैदिक पूजन एवं सत्कार व्यवस्था।",
    },
  ],
  events: [
    {
      id: "tilak",
      titleHi: "शुभ तिलक समारोह",
      datetime: "2027-01-25T16:00:00+05:30",
      endDatetime: "2027-01-25T21:00:00+05:30",
      dateLabelHi: "सोमवार, 25 जनवरी 2027",
      timeLabelHi: "सायं 4:00 बजे से",
      tithiHi: "माघ कृष्ण तृतीया",
      venueNameHi: "अक्षत मैरिज गार्डन, त्योंथर, रीवा (म.प्र.)",
      dressCode: "पीला, सुनहरा या केसरिया पारंपरिक परिधान",
      description:
        "वैदिक मंत्रोच्चार, मंगल शंखनाद एवं बड़े-बुज़ुर्गों के आशीर्वाद के साथ पावन तिलक समारोह।",
      ritualMeaning:
        "तिलक समारोह दोनों परिवारों के परस्पर आदर, स्नेह और शुभ रिश्ते की मंगल स्वीकृति का पवित्र संस्कार है।",
    },
    {
      id: "janeu",
      titleHi: "पावन जनेऊ संस्कार (उपनयन)",
      datetime: "2027-01-29T09:30:00+05:30",
      endDatetime: "2027-01-29T13:00:00+05:30",
      dateLabelHi: "शुक्रवार, 29 जनवरी 2027 (प्रातः)",
      timeLabelHi: "प्रातः 9:30 बजे",
      tithiHi: "माघ कृष्ण सप्तमी — प्रातः शुभ वेला",
      venueNameHi: "शर्मा सदन, वार्ड नं. 1, त्योंथर, रीवा (म.प्र.)",
      dressCode: "पीतांबर, धोती-कुर्ता एवं सात्विक पारंपरिक वस्त्र",
      description:
        "गायत्री मंत्र की गूंज और गुरुजनों के सान्निध्य में यज्ञोपवीत एवं पावन जनेऊ संस्कार का दिव्य आयोजन।",
      ritualMeaning:
        "उपनयन (जनेऊ) संस्कार धर्म, संयम, ज्ञान और जीवन के पवित्र कर्तव्यों के निर्वहन का संकल्प है।",
      honoreesHi: ["आदर्श शर्मा", "सिद्धार्थ शर्मा", "मृत्युंजय शर्मा"],
    },
    {
      id: "shadi",
      titleHi: "शुभ विवाह (शादी एवं पाणिग्रहण)",
      datetime: "2027-01-29T19:00:00+05:30",
      endDatetime: "2027-01-30T01:00:00+05:30",
      dateLabelHi: "शुक्रवार, 29 जनवरी 2027 (रात्रि)",
      timeLabelHi: "सायं 7:00 बजे बारात आगमन | रात्रि 9:00 बजे शुभ विवाह",
      tithiHi: "माघ कृष्ण सप्तमी — शुभ लग्न",
      venueNameHi: "अक्षत मैरिज गार्डन, त्योंथर, रीवा (म.प्र.)",
      dressCode: "लाल, महरून, गुलाबी या सुनहरा शाही परिधान",
      description:
        "आतिशबाज़ी और पुष्प वर्षा के बीच भव्य बारात स्वागत, वरमाला और पवित्र सात फेरे।",
      ritualMeaning:
        "अग्नि को साक्षी मानकर लिए गए सात फेरे अनामिका और शिवम के आजीवन प्रेम, विश्वास और सौभाग्य का बंधन हैं।",
    },
  ],
  travelRoutes: [
    {
      id: "t1",
      fromHi: "प्रयागराज जंक्शन / एयरपोर्ट",
      distanceHi: "लगभग 55 किमी",
      durationHi: "1 घंटे 15 मिनट",
    },
    {
      id: "t2",
      fromHi: "रीवा रेलवे स्टेशन / बस स्टैंड",
      distanceHi: "लगभग 70 किमी",
      durationHi: "1 घंटे 30 मिनट",
    },
    {
      id: "t3",
      fromHi: "त्योंथर एवं चाकघाट बस स्टैंड",
      distanceHi: "लगभग 1 से 12 किमी",
      durationHi: "5 से 20 मिनट",
    },
  ],
  coordinators: [
    { nameHi: "शर्मा परिवार", phone: "9340320550" },
    { nameHi: "शर्मा परिवार", phone: "9993972546" },
  ],
};
