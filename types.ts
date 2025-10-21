export interface Geolocation {
  lat: number;
  lng: number;
}

export interface Farm {
  id: string;
  name: string;
  geolocation: Geolocation | null;
  sows: Sow[];
}

export interface Sow {
  id: string;
  earTag: string;
  breed: string;
  litters: Litter[];
  medications: Medication[];
  vaccinations: Vaccination[];
  matings: Mating[];
  feedRecords: FeedRecord[];
  notes: string;
}

export interface Litter {
  id: string;
  farrowingDate: string;
  liveBorn: number;
  stillborn: number;
  mummified: number;
  weaned: number;
}

export interface Medication {
  id: string;
  date: string;
  name: string;
  reason: string;
}

export interface Vaccination {
  id: string;
  date: string;
  name: string;
}

export interface Mating {
  id: string;
  date: string;
  type: 'Monta Natural' | 'Inseminación Artificial';
  checkupDate: string;
  probableFarrowingDate: string;
}

export interface FeedRecord {
  id: string;
  stage: 'Gestación' | 'Lactancia' | 'Pre-iniciador 0' | 'Pre-iniciador 1' | 'Pre-iniciador 2' | 'Pre-iniciador 3' | 'Pre-iniciador 4' | 'Iniciador' | 'Crecimiento' | 'Desarrollo' | 'Engorda' | 'Finalizador';
  type: string;
  consumptionKg: number;
}

export interface AiMessage {
    sender: 'user' | 'ai';
    text: string;
}