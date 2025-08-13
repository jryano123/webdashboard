export type Place = {
  name: string;
  visitors: number;
  date: Date;
   hoverInfo?: {
    thisCity: number;
    otherProvince: number;
    thisProvince: number;
  };
};

export type City = {
  name: string;
   visitors: number; 
  fvisitors: number; 
  totalvisitors?:number;
  places?: Place[]; 
  date: Date;
  thiscity: number;
  otherprovince: number;
  thisprovince: number;
};

export const cities: City[] = [
  { 
    name: "Mariveles",
    totalvisitors: 32150, 
    visitors: 22500,
    fvisitors: 9650,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60,
    date: new Date("2025-08-01"), 
    places: [
    { name: "Sisiman Lighthouse", visitors: 52000, date: new Date("2025-08-01"),
      hoverInfo: {
          thisCity: 500,
          otherProvince: 1000, 
          thisProvince: 2000
        }
     },
    { name: "Mariveles Clock Tower", visitors: 35000, date: new Date("2025-07-01"),
      hoverInfo: {
          thisCity: 1000,
          otherProvince: 2000, 
          thisProvince: 3000
        }
     },
    { name: "Luzon Viewpoint", visitors: 28000, date: new Date("2025-06-01"),
      hoverInfo: {
          thisCity: 500,
          otherProvince: 700, 
          thisProvince: 900
        }
     },
    { name: "Mariveles Beach", visitors: 15000, date: new Date("2025-05-01"),
      hoverInfo: {
          thisCity: 300,
          otherProvince: 700, 
          thisProvince: 900
        }
     },
    ]
  },
  { 
    name: "Dinalupihan",
    totalvisitors: 27500,  
    visitors: 20500, 
    fvisitors: 7000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-07-01"),
    places: [
      { name: "Balsik Eco Park", visitors: 45000, date: new Date("2025-11-01") },
      { name: "Mabuhay Resort", visitors: 30000, date: new Date("2025-12-01") },
      { name: "Dinalupihan Public Market", visitors: 20000, date: new Date("2025-10-01") },
    ]
  },
  { 
    name: "Balanga",
    totalvisitors: 38500,  
    visitors: 27500, 
    fvisitors: 10000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-06-01"),
    places: [
      { name: "Plaza Mayor de Balanga", visitors: 65000, date: new Date("2025-09-01"),
        hoverInfo: {
          thisCity: 400,
          otherProvince: 700, 
          thisProvince: 800
        }
       },
      { name: "Bataan National Park", visitors: 48000, date: new Date("2025-08-01"),
        hoverInfo: {
          thisCity: 550,
          otherProvince: 1200, 
          thisProvince: 2300
        }
       },
      { name: "Balanga Cathedral", visitors: 38000, date: new Date("2025-07-01"),
        hoverInfo: {
          thisCity: 505,
          otherProvince: 1070, 
          thisProvince: 2500
        }
       },
    ]
  },
  { name: "Limay",
    totalvisitors: 32500, 
    visitors: 23500, 
    fvisitors: 9000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60,  
    date: new Date("2025-05-01"),
    places: [
      { name: "Limay Baywalk", "visitors": 27000, date: new Date("2025-06-01"),
        hoverInfo: {
          thisCity: 250,
          otherProvince: 1200, 
          thisProvince: 2300
        }
       },
      { "name": "Mount Limay Trail", "visitors": 22000, date: new Date("2025-05-01"),
        hoverInfo: {
          thisCity: 540,
          otherProvince: 1200, 
          thisProvince: 2030
        }
       },
      { "name": "PetroVista Museum", "visitors": 18000, date: new Date("2025-04-01"),
        hoverInfo: {
          thisCity: 500,
          otherProvince: 1000, 
          thisProvince: 2000
        }
       }
    ]
  },
  { name: "Hermosa",
    totalvisitors: 26500, 
    visitors: 21500, 
    fvisitors: 5000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-04-01"),
     "places": [
      { "name": "Hermosa Bamboo Grove", "visitors": 25000, date: new Date("2025-03-01") },
      { "name": "St. Peter's Church", "visitors": 21000, date: new Date("2025-02-01") },
      { "name": "EcoFarm Village", "visitors": 19000, date: new Date("2025-01-01") }
    ]
   },
  { name: "Orani",
    totalvisitors: 15500, 
    visitors: 10500, 
    fvisitors: 5000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60,  
    date: new Date("2025-03-01"),
    "places": [
      { "name": "Orani Fish Port", "visitors": 24000, date: new Date("2025-02-01") },
      { "name": "Orani Nature Trail", "visitors": 20000, date: new Date("2025-03-01") },
      { "name": "San Jose Plaza", "visitors": 17000, date: new Date("2025-04-01") }
    ]
  },
  { name: "Orion",
    totalvisitors: 29000, 
    visitors: 21500, 
    fvisitors: 7500,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 55, 
    date: new Date("2025-02-01"),
    places: [
      { name: "Orion Heritage Museum", "visitors": 23000, date: new Date("2025-05-01") },
      { name: "Orion Beachfront", "visitors": 19000, date: new Date("2025-06-01") },
      { name: "Kapitan's Cove", "visitors": 16000, date: new Date("2025-07-01") }
    ]
   },
  { name: "Pilar",
    totalvisitors: 27000, 
    visitors: 19500, 
    fvisitors: 7500,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-01-01"),
    places: [
      { name: "Mount Samat Shrine", "visitors": 40000, date: new Date("2025-08-01") },
      { name: "Pilar Riverwalk", "visitors": 15000, date: new Date("2025-09-01") },
      { name: "Freedom Park", "visitors": 12000, date: new Date("2025-10-01") }
    ]
   },
  { name: "Abucay",
    totalvisitors: 17000, 
    visitors: 10500, 
    fvisitors: 6500,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-02-01"),
    places: [
      { "name": "Abucay Mangrove Trail", "visitors": 18000, date: new Date("2025-11-01") },
      { "name": "Abucay Church", "visitors": 14000, date: new Date("2025-12-01") },
      { "name": "Botanical Garden of Bataan", "visitors": 11000, date: new Date("2025-01-01") }
    ]
   },
  { name: "Samal",
    totalvisitors: 26500, 
    visitors: 18500, 
    fvisitors: 8000,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-03-01"),
    "places": [
      { "name": "Samal Hillside View", "visitors": 16000, date: new Date("2025-02-01")},
      { "name": "Samal Cultural Hall", "visitors": 12000, date: new Date("2025-03-01") },
      { "name": "Sunset Pier", "visitors": 10000, date: new Date("2025-04-01") }
    ]
   },
  { name: "Morong",
    totalvisitors: 30500, 
    visitors: 21000, 
    fvisitors: 9500,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-04-01"),
    "places": [
      { "name": "Morong Beach", "visitors": 22000, date: new Date("2025-05-01") },
      { "name": "Pawikan Conservation Center", "visitors": 18000, date: new Date("2025-06-01") },
      { "name": "Ocean Breeze Resort", "visitors": 15000, date: new Date("2025-07-01") }
    ]
   },
  { name: "Bagac",
    totalvisitors: 30300, 
    visitors: 21700, 
    fvisitors: 8600,
    thiscity: 25,
    otherprovince: 50,
    thisprovince: 60, 
    date: new Date("2025-05-01"),
    "places": [
      { "name": "Las Casas Filipinas de Acuzar", "visitors": 35000, date: new Date("2025-08-01") },
      { "name": "Bagac Cove", "visitors": 14000, date: new Date("2025-09-01") },
      { "name": "Heritage Walkway", "visitors": 12000, date: new Date("2025-010-01") }
    ]
   },
];