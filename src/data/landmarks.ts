export interface Landmark {
  name: string;
  category: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const landmarks: Landmark[] = [
  {
    name: 'Silliman University',
    category: 'Education',
    location: 'Hibbard Avenue',
    description: 'Founded in 1901, this historic campus blends American-era architecture, a museum, and a long tradition of scholarship in the heart of the city.',
    image: 'https://su.edu.ph/media/uploads/2020/08/silliman-Hall-958x636.jpg',
    imageAlt: 'Silliman Hall at Silliman University',
  },
  {
    name: 'St. Catherine of Alexandria Cathedral',
    category: 'Faith',
    location: 'Perdices Street',
    description: 'The city’s principal Roman Catholic church is anchored by a landmark bell tower and a heritage-filled plaza at Dumaguete’s center.',
    image: 'https://filipinohomes123.s3.ap-southeast-1.amazonaws.com/homestv/articles/b47ea03e-1233-4df3-a0a8-02e6b12a6df1.webp',
    imageAlt: 'St. Catherine of Alexandria Cathedral in Dumaguete',
  },
  {
    name: 'Dumaguete Rizal Boulevard',
    category: 'Public space',
    location: 'Rizal Boulevard',
    description: 'A beloved seaside promenade for morning walks, sunset watching, street food, and the easy rhythm of everyday Dumaguete life.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3bMv4Ui_keezxDxjLhtcKeFma9KgcaWH_oRuA7c4eA3JrH5xEZ70L51k&s=10',
    imageAlt: 'Dumaguete Rizal Boulevard waterfront',
  },
  {
    name: 'Silliman Anthropology Museum',
    category: 'Museum',
    location: 'Silliman Campus',
    description: 'One of the country’s oldest anthropology museums preserves archaeological, ethnographic, and natural history collections.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGRNDvcxkKWb-VPvAgkshcyGvJAHW3Ph5qDyj0Bin7Wg&s=10',
    imageAlt: 'Silliman Anthropology Museum',
  },
  {
    name: 'Casaroro Falls',
    category: 'Nature',
    location: 'Valencia',
    description: 'A dramatic waterfall hidden in the foothills of Mount Talinis, reached through a scenic trail and a steep descent.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbJw-QYN1Q-Dpo4Xw7sFxihCZnCH8Jd1AZqaA2ZabV4Q&s=10',
    imageAlt: 'Casaroro Falls in Valencia',
  },
  {
    name: 'Apo Island',
    category: 'Marine heritage',
    location: 'Dauin',
    description: 'A community-managed marine sanctuary known for sea turtles, coral gardens, and a pioneering local conservation story.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcnYKRwvJbyYTZGY4D6i8QR4jEX2sgr01f2PPOpMJWbg&s=10',
    imageAlt: 'Apo Island marine sanctuary',
  },
];
