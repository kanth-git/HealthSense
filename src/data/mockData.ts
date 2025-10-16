export interface Hospital {
  id: string;
  name: string;
  lat: number;
  lng: number;
  phone: string;
  emergency: boolean;
}

export interface Pharmacy {
  id: string;
  name: string;
  lat: number;
  lng: number;
  phone: string;
  medicines: string[];
}

export interface Medicine {
  name: string;
  genericAlternatives: string[];
  price: number;
}

export interface RescueMedicine {
  id: string;
  name: string;
  expiryDate: string;
  quantity: number;
  donorName: string;
  location: string;
  claimed: boolean;
}

export const hospitals: Hospital[] = [
  { id: 'h1', name: 'Apollo Hospital', lat: 28.5355, lng: 77.3910, phone: '+91-9876543210', emergency: true },
  { id: 'h2', name: 'Fortis Healthcare', lat: 28.5450, lng: 77.4000, phone: '+91-9876543211', emergency: true },
  { id: 'h3', name: 'Max Super Speciality', lat: 28.5300, lng: 77.3850, phone: '+91-9876543212', emergency: true },
  { id: 'h4', name: 'AIIMS Delhi', lat: 28.5250, lng: 77.3950, phone: '+91-9876543213', emergency: true },
  { id: 'h5', name: 'Safdarjung Hospital', lat: 28.5400, lng: 77.3800, phone: '+91-9876543214', emergency: true },
];

export const pharmacies: Pharmacy[] = [
  {
    id: 'p1',
    name: 'MedPlus Pharmacy',
    lat: 28.5370,
    lng: 77.3920,
    phone: '+91-9876543220',
    medicines: ['Paracetamol', 'Amoxicillin', 'Ibuprofen', 'Cetirizine']
  },
  {
    id: 'p2',
    name: 'Apollo Pharmacy',
    lat: 28.5420,
    lng: 77.3980,
    phone: '+91-9876543221',
    medicines: ['Paracetamol', 'Azithromycin', 'Omeprazole', 'Metformin']
  },
  {
    id: 'p3',
    name: 'Wellness Forever',
    lat: 28.5320,
    lng: 77.3870,
    phone: '+91-9876543222',
    medicines: ['Dolo 650', 'Crocin', 'Ibuprofen', 'Amoxicillin']
  },
  {
    id: 'p4',
    name: 'Netmeds Store',
    lat: 28.5280,
    lng: 77.3940,
    phone: '+91-9876543223',
    medicines: ['Paracetamol', 'Azithromycin', 'Cetirizine', 'Pantoprazole']
  },
  {
    id: 'p5',
    name: '1mg Store',
    lat: 28.5380,
    lng: 77.3820,
    phone: '+91-9876543224',
    medicines: ['Dolo 650', 'Paracetamol', 'Ibuprofen', 'Metformin']
  },
];

export const medicineDatabase: Record<string, Medicine> = {
  'Paracetamol': {
    name: 'Paracetamol',
    genericAlternatives: ['Dolo 650', 'Crocin', 'Calpol'],
    price: 25
  },
  'Ibuprofen': {
    name: 'Ibuprofen',
    genericAlternatives: ['Brufen', 'Combiflam', 'Advil'],
    price: 45
  },
  'Amoxicillin': {
    name: 'Amoxicillin',
    genericAlternatives: ['Novamox', 'Moxikind'],
    price: 85
  },
  'Azithromycin': {
    name: 'Azithromycin',
    genericAlternatives: ['Azithral', 'Zithromax'],
    price: 120
  },
  'Cetirizine': {
    name: 'Cetirizine',
    genericAlternatives: ['Okacet', 'Alerid'],
    price: 35
  },
  'Omeprazole': {
    name: 'Omeprazole',
    genericAlternatives: ['Omez', 'Prilosec'],
    price: 55
  },
  'Metformin': {
    name: 'Metformin',
    genericAlternatives: ['Glycomet', 'Glucophage'],
    price: 40
  }
};

export const initialRescueMedicines: RescueMedicine[] = [
  {
    id: 'rm1',
    name: 'Paracetamol 500mg',
    expiryDate: '2025-12-31',
    quantity: 20,
    donorName: 'Rajesh Kumar',
    location: 'Noida Sector 62',
    claimed: false
  },
  {
    id: 'rm2',
    name: 'Cetirizine 10mg',
    expiryDate: '2026-03-15',
    quantity: 15,
    donorName: 'Priya Sharma',
    location: 'Greater Noida',
    claimed: false
  },
  {
    id: 'rm3',
    name: 'Ibuprofen 400mg',
    expiryDate: '2025-11-20',
    quantity: 30,
    donorName: 'Amit Patel',
    location: 'Noida Sector 18',
    claimed: false
  }
];

export interface DosageInfo {
  medicine: string;
  kid: {
    dose: string;
    timing: string;
    food: string;
    duration: string;
  };
  adult: {
    dose: string;
    timing: string;
    food: string;
    duration: string;
  };
}

export const dosageDatabase: Record<string, DosageInfo> = {
  'Paracetamol': {
    medicine: 'Paracetamol',
    kid: {
      dose: '250-500mg per dose',
      timing: 'Every 4-6 hours as needed',
      food: 'Can be taken with or without food',
      duration: 'Not more than 5 days without consulting doctor'
    },
    adult: {
      dose: '500-1000mg per dose',
      timing: 'Every 4-6 hours as needed',
      food: 'Can be taken with or without food',
      duration: 'Not more than 7 days without consulting doctor'
    }
  },
  'Ibuprofen': {
    medicine: 'Ibuprofen',
    kid: {
      dose: '200mg per dose',
      timing: 'Every 6-8 hours with food',
      food: 'Must be taken after food',
      duration: 'Not more than 3 days without consulting doctor'
    },
    adult: {
      dose: '400-600mg per dose',
      timing: 'Every 6-8 hours with food',
      food: 'Must be taken after food',
      duration: 'Not more than 5 days without consulting doctor'
    }
  },
  'Cetirizine': {
    medicine: 'Cetirizine',
    kid: {
      dose: '5mg once daily',
      timing: 'Evening or bedtime',
      food: 'Can be taken with or without food',
      duration: 'As prescribed by doctor, typically 5-7 days'
    },
    adult: {
      dose: '10mg once daily',
      timing: 'Evening or bedtime',
      food: 'Can be taken with or without food',
      duration: 'As prescribed by doctor, typically 7-10 days'
    }
  },
  'Amoxicillin': {
    medicine: 'Amoxicillin',
    kid: {
      dose: '250mg three times daily',
      timing: 'Morning, afternoon, night (8-hour intervals)',
      food: 'Can be taken with or without food',
      duration: 'Complete full course (5-7 days as prescribed)'
    },
    adult: {
      dose: '500mg three times daily',
      timing: 'Morning, afternoon, night (8-hour intervals)',
      food: 'Can be taken with or without food',
      duration: 'Complete full course (7-10 days as prescribed)'
    }
  }
};
