import Category from '../models/category';
import Food from '../models/food';

export const CATEGORIES = [
  new Category('c1', 'İtalya', 'pink'),
  new Category('c2', 'Türkiye', 'darkpink'),
  new Category('c3', 'Almanya', 'brown'),
  new Category('c4', 'Japonya', 'yellow'),
  new Category('c5', 'ABD', 'blue'),
  new Category('c6', 'Brezilya', 'green'),
  new Category('c7', 'Etiyopya', 'lightblue'),
  new Category('c8', 'Hindistan', 'lightgreen'),
];

// Her ülke için paket içerikleri
export const FOODS = [
  new Food(
    'p1',
    ['c1'],
    'İtalya Günlük Paket',
    'orta fiyatlı',
    '1 GB internet',
    'https://flagcdn.com/w320/it.png', // İtalya bayrağı
    ['Geçerlilik: 24 saat', '1 GB internet', '100 dk konuşma', '50 SMS']
  ),
  new Food(
    'p2',
    ['c2'],
    'Türkiye Yurt Dışı Paketi',
    'uygun fiyatlı',
    '5 GB internet',
    'https://flagcdn.com/w320/tr.png', // Türkiye bayrağı
    ['Geçerlilik: 7 gün', '5 GB internet', '500 dk konuşma', '100 SMS']
  ),
  new Food(
    'p3',
    ['c3'],
    'Almanya Haftalık Paket',
    'pahalı',
    '10 GB internet',
    'https://flagcdn.com/w320/de.png', // Almanya bayrağı
    ['Geçerlilik: 7 gün', '10 GB internet', 'Sınırsız Turkcell konuşma', '100 SMS']
  ),
  new Food(
    'p4',
    ['c4'],
    'Japonya Günlük Paket',
    'orta fiyatlı',
    '2 GB internet',
    'https://flagcdn.com/w320/jp.png', // Japonya bayrağı
    ['Geçerlilik: 24 saat', '2 GB internet', '50 dk konuşma', '50 SMS']
  ),
  new Food(
    'p5',
    ['c5'],
    'ABD Mega Paket',
    'pahalı',
    '20 GB internet',
    'https://flagcdn.com/w320/us.png', // ABD bayrağı
    ['Geçerlilik: 30 gün', '20 GB internet', 'Sınırsız Turkcell konuşma', '200 SMS']
  ),
  new Food(
    'p6',
    ['c6'],
    'Brezilya Haftalık Paket',
    'uygun fiyatlı',
    '3 GB internet',
    'https://flagcdn.com/w320/br.png', // Brezilya bayrağı
    ['Geçerlilik: 7 gün', '3 GB internet', '100 dk konuşma', '50 SMS']
  ),
  new Food(
    'p7',
    ['c7'],
    'Etiyopya Günlük Paket',
    'uygun fiyatlı',
    '500 MB internet',
    'https://flagcdn.com/w320/et.png', // Etiyopya bayrağı
    ['Geçerlilik: 24 saat', '500 MB internet', '50 dk konuşma', '20 SMS']
  ),
  new Food(
    'p8',
    ['c8'],
    'Hindistan Haftalık Paket',
    'orta fiyatlı',
    '5 GB internet',
    'https://flagcdn.com/w320/in.png', // Hindistan bayrağı
    ['Geçerlilik: 7 gün', '5 GB internet', '200 dk konuşma', '50 SMS']
  ),
];
