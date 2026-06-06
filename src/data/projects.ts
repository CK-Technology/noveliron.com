export interface Project {
  name: string;
  location: string;
  image: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Northeastern University',
    location: 'Boston, MA',
    image: '/images/projects/northeastern-univ.JPG',
    featured: true,
  },
  {
    name: 'Harvard CGIS',
    location: 'Cambridge, MA',
    image: '/images/projects/harvard-cgis.jpg',
    featured: true,
  },
  {
    name: '548 Kingston St.',
    location: 'Boston, MA',
    image: '/images/projects/kingston-st.jpg',
  },
  {
    name: 'Simple Bridge',
    location: 'Portland, ME',
    image: '/images/projects/simple-bridge.jpg',
  },
  {
    name: 'Mystic West',
    location: 'Medford, MA',
    image: '/images/projects/mystic-west.jpg',
    featured: true,
  },
  {
    name: 'Springfield College',
    location: 'Springfield, MA',
    image: '/images/projects/springfield-college.jpg',
    featured: true,
  },
  {
    name: 'St. Sebastians',
    location: 'Portsmouth, NH',
    image: '/images/projects/st-sebastians.jpg',
  },
  {
    name: 'Boylston St.',
    location: 'Boston, MA',
    image: '/images/projects/boylston-st.jpg',
  },
  {
    name: 'First Parish Church',
    location: 'Saco, ME',
    image: '/images/projects/first-parish-church.JPG',
  },
  {
    name: 'Capitol Commons',
    location: 'Concord, NH',
    image: '/images/projects/capitol-commons.jpg',
    featured: true,
  },
  {
    name: 'Crosstown Office',
    location: 'Boston, MA',
    image: '/images/projects/crosstown-office.jpg',
  },
  {
    name: 'Maine Medical Bridge',
    location: 'Portland, ME',
    image: '/images/projects/maine-medical-bridge.jpg',
    featured: true,
  },
  {
    name: 'Islamic Center',
    location: 'Roxbury, MA',
    image: '/images/projects/islamic-center.jpg',
  },
  {
    name: 'Eagle Building',
    location: 'Portsmouth, NH',
    image: '/images/projects/eagle-building.jpg',
  },
  {
    name: 'James & Stearns',
    location: 'Amherst, MA',
    image: '/images/projects/james-stearns.jpg',
  },
];
