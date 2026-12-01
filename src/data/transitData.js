// Real-world Chennai transit data for ChennaiOne
export const NEARBY_STOP = {
  id: 'alandur-metro-rs',
  name: 'Alandur Metro RS',
  area: 'Alandur',
  busesCount: 16,
  directions: [
    {
      directionName: 'Towards ST. THOMAS MOUNT (NE)',
      subtext: '+37 more >',
      buses: [
        {
          id: '52c-1',
          routeNo: '52C',
          destination: 'To Hasthinap...',
          fullDestination: 'To Hasthinapuram via Chromepet',
          origin: 'Broadway',
          etaMinutes: 2,
          etaText: '2 MIN',
          type: 'ORD',
          typeDesc: 'Ordinary Service',
          live: true,
          scheduledTime: null,
          frequency: 'Every 8 mins',
          fare: '₹12',
          occupancy: 'Moderate (Seats Available)',
          stops: [
            { name: 'Guindy Asiad', time: '8:52 PM', passed: true },
            { name: 'Alandur Metro RS', time: '9:02 PM', current: true },
            { name: 'St. Thomas Mount', time: '9:08 PM', passed: false },
            { name: 'Pallavaram', time: '9:18 PM', passed: false },
            { name: 'Chromepet', time: '9:27 PM', passed: false },
            { name: 'Hasthinapuram', time: '9:38 PM', passed: false },
          ]
        },
        {
          id: '70v-1',
          routeNo: '70V',
          destination: 'To Kcbt - Kila...',
          fullDestination: 'To Kilambakkam KCBT',
          origin: 'Koyambedu CMBT',
          etaMinutes: 2,
          etaText: '2 MIN',
          type: 'DLX',
          typeDesc: 'Deluxe Bus',
          subtext: 'THEN 4 MIN, 6 MIN',
          live: true,
          scheduledTime: null,
          frequency: 'Every 4 mins',
          fare: '₹28',
          occupancy: 'High (Standing Only)',
          stops: [
            { name: 'Ekkattuthangal', time: '8:55 PM', passed: true },
            { name: 'Alandur Metro RS', time: '9:02 PM', current: true },
            { name: 'Guindy RS', time: '9:07 PM', passed: false },
            { name: 'Airport Metro', time: '9:15 PM', passed: false },
            { name: 'Tambaram Sanatorium', time: '9:35 PM', passed: false },
            { name: 'Kilambakkam KCBT', time: '9:55 PM', passed: false },
          ]
        },
        {
          id: '21g-1',
          routeNo: '21G',
          destination: 'To Tambaram...',
          fullDestination: 'To Tambaram West via Guindy',
          origin: 'Broadway',
          etaMinutes: 5,
          etaText: '5 MIN',
          type: 'ORD',
          typeDesc: 'Ordinary Service',
          live: true,
          scheduledTime: null,
          frequency: 'Every 6 mins',
          fare: '₹15',
          occupancy: 'Low',
          stops: [
            { name: 'Saidapet', time: '8:50 PM', passed: true },
            { name: 'Alandur Metro RS', time: '9:05 PM', current: true },
            { name: 'Pallavaram', time: '9:22 PM', passed: false },
            { name: 'Tambaram West', time: '9:40 PM', passed: false }
          ]
        }
      ]
    },
    {
      directionName: 'Towards ST. THOMAS MOUNT P.O (SW)',
      subtext: '',
      buses: [
        {
          id: 's82-1',
          routeNo: 'S82',
          destination: 'To Madipakk...',
          fullDestination: 'To Madipakkam Bus Stand',
          origin: 'St. Thomas Mount P.O',
          etaMinutes: 10,
          etaText: '09:10 PM',
          type: 'EXP',
          typeDesc: 'Express Small Bus',
          subtext: 'SCHEDULED',
          live: false,
          scheduledTime: '09:10 PM',
          frequency: 'Scheduled at 09:10 PM',
          fare: '₹14',
          occupancy: 'Expected Moderate',
          stops: [
            { name: 'St. Thomas Mount P.O', time: '9:00 PM', passed: false },
            { name: 'Alandur Post Office', time: '9:10 PM', current: true },
            { name: 'Adambakkam', time: '9:18 PM', passed: false },
            { name: 'Vanuvampet', time: '9:25 PM', passed: false },
            { name: 'Madipakkam B.S', time: '9:35 PM', passed: false },
          ]
        },
        {
          id: '18a-1',
          routeNo: '18A',
          destination: 'To Broadway...',
          fullDestination: 'To Broadway via Anna Salai',
          origin: 'Tambaram',
          etaMinutes: 15,
          etaText: '09:15 PM',
          type: 'DLX',
          typeDesc: 'Deluxe Bus',
          subtext: 'SCHEDULED',
          live: false,
          scheduledTime: '09:15 PM',
          fare: '₹22',
          occupancy: 'High',
          stops: [
            { name: 'Airport', time: '8:58 PM', passed: true },
            { name: 'Alandur Metro RS', time: '9:15 PM', current: true },
            { name: 'Guindy', time: '9:22 PM', passed: false },
            { name: 'Teynampet', time: '9:38 PM', passed: false },
            { name: 'Broadway', time: '10:05 PM', passed: false }
          ]
        }
      ]
    }
  ]
};

export const PAST_TICKETS = [
  {
    id: 'TKT-20261022-01',
    mode: 'BUS',
    typeBadge: 'BUS',
    from: 'PERUNGALATHUR',
    to: 'Alandur Depot',
    fare: 25,
    formattedFare: '₹ 25',
    date: '22 Oct 2026',
    time: '12:20 pm',
    status: 'Expired',
    busNo: '70V / DLX',
    txnId: 'CUMTA-MTC-99482103',
    ticketNo: 'TN-01-A-882194',
    validTill: '22 Oct 2026, 02:20 pm',
    passengers: 1
  },
  {
    id: 'TKT-20261022-02',
    mode: 'BUS',
    typeBadge: 'BUS',
    from: 'MAMBAKKAM VIT UNI...',
    fullFrom: 'MAMBAKKAM VIT UNIVERSITY',
    to: 'PERUNGALATHUR',
    fare: 30,
    formattedFare: '₹ 30',
    date: '22 Oct 2026',
    time: '11:57 am',
    status: 'Expired',
    busNo: '51V / EXP',
    txnId: 'CUMTA-MTC-99481542',
    ticketNo: 'TN-01-B-320911',
    validTill: '22 Oct 2026, 01:57 pm',
    passengers: 1
  },
  {
    id: 'TKT-20261020-01',
    mode: 'BUS',
    typeBadge: 'BUS',
    from: 'PERUNGALATHUR',
    to: 'Alanthur metro',
    fare: 13,
    formattedFare: '₹ 13',
    date: '20 Oct 2026',
    time: '1:25 pm',
    status: 'Expired',
    busNo: '52C / ORD',
    txnId: 'CUMTA-MTC-99371084',
    ticketNo: 'TN-01-C-672159',
    validTill: '20 Oct 2026, 03:25 pm',
    passengers: 1
  },
  {
    id: 'TKT-20261020-02',
    mode: 'BUS',
    typeBadge: 'BUS',
    from: 'PERUNGALATHUR',
    to: 'Alandur Depot',
    fare: 25,
    formattedFare: '₹ 25',
    date: '20 Oct 2026',
    time: '09:40 am',
    status: 'Expired',
    busNo: '70V / DLX',
    txnId: 'CUMTA-MTC-99368812',
    ticketNo: 'TN-01-A-443912',
    validTill: '20 Oct 2026, 11:40 am',
    passengers: 1
  }
];

export const BUS_PASSES = [
  {
    id: 'pass-1000',
    name: '1000 Pass',
    price: 1000,
    formattedPrice: '₹1000',
    validity: '1 Month (30 Days)',
    validTag: 'Valid in all non-AC buses',
    badgeColor: 'gold',
    features: [
      'Unlimited travel across Chennai Metropolitan Area',
      'Valid in all MTC Ordinary & Express (White board / Green board)',
      'Digital QR pass in ChennaiOne wallet',
      'No physical card queue required'
    ]
  },
  {
    id: 'pass-2000',
    name: '2000 Pass',
    price: 2000,
    formattedPrice: '₹2000',
    validity: '1 Month (30 Days)',
    validTag: 'Valid in all buses including AC',
    badgeColor: 'silver',
    features: [
      'Unlimited travel in ALL MTC buses (AC Volvo, Deluxe, Express, Ordinary)',
      'Priority boarding validation via QR code',
      'Valid on Airport express & IT Corridor express routes',
      'Valid for 30 consecutive days from activation'
    ]
  }
];

export const USER_PROFILE = {
  name: 'Dharani',
  initial: 'D',
  phone: '9042503337',
  email: 'dharani@chennai.transit',
  city: 'Chennai',
  preferredLanguage: 'English / தமிழ்',
  memberSince: 'March 2025',
  totalTrips: 148,
  savedCo2: '42.5 kg',
  walletBalance: '₹ 240.00'
};

export const CHENNAI_STATIONS = [
  { name: 'Alandur Metro', type: 'Metro & Bus Junction', distance: '100m' },
  { name: 'Guindy Railway & Metro', type: 'Multimodal Hub', distance: '2.1 km' },
  { name: 'Perungalathur Junction', type: 'Bus & Sub-Urban', distance: '14.5 km' },
  { name: 'Kilambakkam KCBT', type: 'Mega Bus Terminal', distance: '19.2 km' },
  { name: 'Koyambedu CMBT', type: 'Metro & Bus Interchange', distance: '8.4 km' },
  { name: 'Chennai Central (Puratchi Thalaivar Dr. MGR)', type: 'Railway & Metro Hub', distance: '12.8 km' },
  { name: 'T. Nagar (Panagal Park)', type: 'Commercial Hub', distance: '6.2 km' },
  { name: 'Chennai International Airport', type: 'Airport Metro Station', distance: '4.8 km' },
  { name: 'Tambaram Railway Station', type: 'Major Sub-urban Terminal', distance: '11.2 km' },
  { name: 'Mambakkam VIT University', type: 'South Chennai Hub', distance: '18.7 km' },
  { name: 'Velachery MRTS Terminal', type: 'MRTS & Bus Hub', distance: '5.9 km' },
  { name: 'Marina Beach (Light House)', type: 'Scenic Coastline', distance: '11.5 km' }
];
