export interface Equipment {
  name: string;
  description: string;
  image: string;
}

export const equipment: Equipment[] = [
  {
    name: 'CNC Structural Steel Burning System',
    description: 'Computer-controlled precision cutting system for structural steel members, ensuring accurate fabrication to specification.',
    image: '/images/equipment/cnc-burning-system.jpg',
  },
  {
    name: 'CNC Controlled Anglemasters',
    description: 'Automated angle processing equipment for precise punching, shearing, and marking of structural angles.',
    image: '/images/equipment/anglemaster.jpg',
  },
  {
    name: 'Multi Spindle Drill',
    description: 'High-capacity drilling system capable of processing multiple holes simultaneously for increased production efficiency.',
    image: '/images/equipment/multi-spindle-drill.jpg',
  },
  {
    name: '8-Wheel Shot Blast Machine',
    description: 'Industrial surface preparation system that cleans and profiles steel prior to coating, ensuring optimal paint adhesion.',
    image: '/images/equipment/shot-blast-machine.jpg',
  },
  {
    name: 'Pacific K-Series Press Brake',
    description: 'Heavy-duty press brake for bending and forming steel plates and structural shapes to required specifications.',
    image: '/images/equipment/press-brake.jpg',
  },
  {
    name: 'Cambco Model 1400',
    description: 'Beam coping and cutting machine for precision fabrication of structural steel connections.',
    image: '/images/equipment/cambco-1400.jpg',
  },
];
