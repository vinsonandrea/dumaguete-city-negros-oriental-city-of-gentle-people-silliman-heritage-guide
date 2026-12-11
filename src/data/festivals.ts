export interface Festival {
  name: string;
  month: string;
  description: string;
  highlight: string;
  image: string;
  imageAlt: string;
}

export const festivals: Festival[] = [
  {
    name: 'Sandurot Festival',
    month: 'November',
    description: 'Dumaguete’s city festival celebrates friendship and cultural diversity through street dancing, colorful costumes, and community performances.',
    highlight: 'Street dance · Cultural showcase',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV0c6Tp5zsblAg2Auy07swc8WrsJ5Nd41rB6CiJUQ1UA&s=10',
    imageAlt: 'Sandurot Festival street celebration',
  },
  {
    name: 'Buglasan Festival',
    month: 'October',
    description: 'The province-wide “Festival of Festivals” gathers Negros Oriental communities for competitions, exhibits, and a vibrant display of local identity.',
    highlight: 'Provincial showcase · Heritage booths',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9bDiYsGv3zj9GHitRWUpGZu-LcHmH-MohnF3ijhf76g&s=10',
    imageAlt: 'Buglasan Festival cultural celebration',
  },
  {
    name: 'Kabulakan Festival',
    month: 'May',
    description: 'A colorful flower festival that highlights Dumaguete’s gardens, creativity, and community pride through floral displays and lively performances.',
    highlight: 'Floral parade · Community showcase',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuiBAoEViPj-YeKametqFpc4qu8zbK-jaP-GZHHTu8lQ&s=10',
    imageAlt: 'Kabulakan Festival celebration',
  },
  {
    name: "Silliman University Founder’s Week",
    month: 'August',
    description: 'A week of academic, cultural, and community activities honoring Silliman University’s founding and its lasting contribution to Dumaguete.',
    highlight: 'Academic events · Cultural performances',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd4-7MYvoQBJ7YPh59Ce_7EEubWjAkYsIjC9JFk7dyWA&s=10',
    imageAlt: 'Silliman University Founder’s Week',
  },
];
