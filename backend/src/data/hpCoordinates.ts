import { Coordinate } from '../types';

// Route 1: Shimla -> Solan -> Bilaspur -> Mandi -> Kullu -> Manali
export const SHIMLA_MANALI_COORDINATES: Coordinate[] = [
  { lat: 31.1048, lng: 77.1734 }, // ISBT Shimla
  { lat: 31.1120, lng: 77.1650 }, // Tutikandi Shimla
  { lat: 31.1400, lng: 77.1200 }, // Shoghi
  { lat: 31.2000, lng: 77.0500 }, // Namhol
  { lat: 31.3300, lng: 76.7600 }, // Bilaspur ISBT
  { lat: 31.4200, lng: 76.8800 }, // Sundernagar
  { lat: 31.5200, lng: 76.9000 }, // Ner Chowk
  { lat: 31.7087, lng: 76.9320 }, // Mandi ISBT
  { lat: 31.6800, lng: 77.0400 }, // Pandoh Dam
  { lat: 31.7400, lng: 77.1500 }, // Aut Tunnel
  { lat: 31.8500, lng: 77.1500 }, // Bhuntar Airport
  { lat: 31.9578, lng: 77.1095 }, // Kullu ISBT
  { lat: 32.1000, lng: 77.1800 }, // Patlikuhal
  { lat: 32.2432, lng: 77.1892 }  // Manali Bus Stand
];

// Route 2: Dharamshala -> Kangra -> Ranital -> Hamirpur -> Bilaspur -> Shimla
export const DHARAMSHALA_SHIMLA_COORDINATES: Coordinate[] = [
  { lat: 32.2190, lng: 76.3234 }, // Dharamshala ISBT
  { lat: 32.0998, lng: 76.2691 }, // Kangra Bus Stand
  { lat: 31.9500, lng: 76.3200 }, // Ranital
  { lat: 31.6862, lng: 76.5213 }, // Hamirpur ISBT
  { lat: 31.3300, lng: 76.7600 }, // Bilaspur ISBT
  { lat: 31.1400, lng: 77.1200 }, // Shoghi
  { lat: 31.1048, lng: 77.1734 }  // Shimla ISBT
];

// Route 3: Shimla Local EV Circular
export const SHIMLA_LOCAL_EV_COORDINATES: Coordinate[] = [
  { lat: 31.1048, lng: 77.1734 }, // ISBT Shimla
  { lat: 31.1030, lng: 77.1680 }, // Old Bus Stand Shimla
  { lat: 31.0990, lng: 77.1740 }, // Lift / Mall Road Entrance
  { lat: 31.0920, lng: 77.1850 }, // Chotta Shimla
  { lat: 31.1010, lng: 77.1950 }, // Sanjauli Chowk
  { lat: 31.1080, lng: 77.1820 }, // Lakkar Bazar
  { lat: 31.1048, lng: 77.1734 }  // ISBT Shimla
];

// Route 4: Mandi -> Pandoh -> Aut -> Bhuntar -> Kullu
export const MANDI_KULLU_COORDINATES: Coordinate[] = [
  { lat: 31.7087, lng: 76.9320 }, // Mandi ISBT
  { lat: 31.6800, lng: 77.0400 }, // Pandoh
  { lat: 31.7400, lng: 77.1500 }, // Aut
  { lat: 31.8500, lng: 77.1500 }, // Bhuntar
  { lat: 31.9578, lng: 77.1095 }  // Kullu ISBT
];

// Route 5: Solan -> Kandaghat -> Shoghi -> Shimla
export const SOLAN_SHIMLA_COORDINATES: Coordinate[] = [
  { lat: 30.9045, lng: 77.0967 }, // Solan ISBT
  { lat: 30.9800, lng: 77.1000 }, // Salogra
  { lat: 31.0200, lng: 77.1100 }, // Kandaghat
  { lat: 31.0800, lng: 77.1200 }, // Taradevi
  { lat: 31.1400, lng: 77.1200 }, // Shoghi
  { lat: 31.1048, lng: 77.1734 }  // Shimla ISBT
];

// Route 6: Shimla -> Solan -> Parwanoo -> Chandigarh ISBT 43
export const SHIMLA_CHANDIGARH_COORDINATES: Coordinate[] = [
  { lat: 31.1048, lng: 77.1734 }, // Shimla ISBT
  { lat: 31.0200, lng: 77.1100 }, // Kandaghat
  { lat: 30.9045, lng: 77.0967 }, // Solan ISBT
  { lat: 30.8400, lng: 76.9600 }, // Dharampur
  { lat: 30.8300, lng: 76.9300 }, // Parwanoo
  { lat: 30.8400, lng: 76.9000 }, // Kalka
  { lat: 30.7333, lng: 76.7794 }  // Chandigarh ISBT 43
];

// Route 7: Manali -> Kullu -> Mandi -> Bilaspur -> Chandigarh ISBT 43
export const MANALI_CHANDIGARH_COORDINATES: Coordinate[] = [
  { lat: 32.2432, lng: 77.1892 }, // Manali Bus Stand
  { lat: 31.9578, lng: 77.1095 }, // Kullu ISBT
  { lat: 31.7087, lng: 76.9320 }, // Mandi ISBT
  { lat: 31.4200, lng: 76.8800 }, // Sundernagar
  { lat: 31.3300, lng: 76.7600 }, // Bilaspur ISBT
  { lat: 31.1800, lng: 76.5500 }, // Swarghat
  { lat: 30.7333, lng: 76.7794 }  // Chandigarh ISBT 43
];

// Route 8: Dharamshala -> Palampur -> Jogindernagar -> Mandi -> Kullu -> Manali
export const DHARAMSHALA_MANALI_COORDINATES: Coordinate[] = [
  { lat: 32.2190, lng: 76.3234 }, // Dharamshala ISBT
  { lat: 32.1109, lng: 76.5363 }, // Palampur
  { lat: 32.0000, lng: 76.7800 }, // Baijnath
  { lat: 31.9800, lng: 76.8800 }, // Jogindernagar
  { lat: 31.7087, lng: 76.9320 }, // Mandi ISBT
  { lat: 31.9578, lng: 77.1095 }, // Kullu ISBT
  { lat: 32.2432, lng: 77.1892 }  // Manali Bus Stand
];

// Route 9: Mandi -> Sundernagar -> Bilaspur -> Shimla
export const MANDI_SHIMLA_COORDINATES: Coordinate[] = [
  { lat: 31.7087, lng: 76.9320 }, // Mandi ISBT
  { lat: 31.4200, lng: 76.8800 }, // Sundernagar
  { lat: 31.3300, lng: 76.7600 }, // Bilaspur ISBT
  { lat: 31.2000, lng: 77.0500 }, // Namhol
  { lat: 31.1400, lng: 77.1200 }, // Shoghi
  { lat: 31.1048, lng: 77.1734 }  // Shimla ISBT
];

// Route 10: Una -> Hamirpur -> Bilaspur -> Shimla
export const UNA_SHIMLA_COORDINATES: Coordinate[] = [
  { lat: 31.4685, lng: 76.2708 }, // Una ISBT
  { lat: 31.5500, lng: 76.4000 }, // Bangana
  { lat: 31.6862, lng: 76.5213 }, // Hamirpur ISBT
  { lat: 31.3300, lng: 76.7600 }, // Bilaspur ISBT
  { lat: 31.1048, lng: 77.1734 }  // Shimla ISBT
];
