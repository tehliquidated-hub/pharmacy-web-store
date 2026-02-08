const { sequelize } = require('../config/database');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

// Reusable seed function (does NOT call sequelize.sync or process.exit)
const seedData = async () => {
    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Без рецепта', description: 'Лекарства, които не изискват рецепта' },
      { name: 'С рецепта', description: 'Лекарства, изискващи лекарска рецепта' },
      { name: 'Витамини и добавки', description: 'Хранителни добавки и витамини' },
      { name: 'Козметика и лична хигиена', description: 'Продукти за лична хигиена и козметика' },
      { name: 'Медицински изделия', description: 'Медицински уреди и изделия' },
      { name: 'Бебешки продукти', description: 'Продукти за бебета и малки деца' }
    ]);
    console.log(`✅ Categories created: ${categories.length}`);

    // Create admin user
    const admin = await User.create({
      email: 'admin@pharmacy.bg',
      password: 'admin123',
      firstName: 'Админ',
      lastName: 'Аптека',
      phone: '0888123456',
      address: 'ул. Главна 1, София',
      role: 'admin'
    });
    console.log(`✅ Admin user created: ${admin.email}`);

    // Create test user
    const user = await User.create({
      email: 'user@test.bg',
      password: 'test123',
      firstName: 'Иван',
      lastName: 'Иванов',
      phone: '0899123456',
      address: 'ул. Тестова 10, Пловдив',
      role: 'user'
    });
    console.log(`✅ Test user created: ${user.email}`);

    // Create products
    const products = await Product.bulkCreate([
      {
        name: 'Аспирин 500mg',
        description: 'Обезболяващо и противовъзпалително средство. Използва се за облекчаване на болка, температура и възпаление.',
        activeIngredient: 'Ацетилсалицилова киселина',
        price: 5.99,
        stock: 100,
        imageUrl: '/images/aspirin.jpg',
        requiresPrescription: false,
        manufacturer: 'Bayer',
        categoryId: 1
      },
      {
        name: 'Парацетамол 500mg',
        description: 'Аналгетик и антипиретик. Ефективен при главоболие, зъбобол и температура.',
        activeIngredient: 'Парацетамол',
        price: 3.49,
        stock: 150,
        imageUrl: '/images/paracetamol.jpg',
        requiresPrescription: false,
        manufacturer: 'Actavis',
        categoryId: 1
      },
      {
        name: 'Ибупрофен 400mg',
        description: 'Нестероидно противовъзпалително средство за облекчаване на болка и възпаление.',
        activeIngredient: 'Ибупрофен',
        price: 6.99,
        stock: 80,
        imageUrl: '/images/ibuprofen.jpg',
        requiresPrescription: false,
        manufacturer: 'Sopharma',
        categoryId: 1
      },
      {
        name: 'Амоксицилин 500mg',
        description: 'Антибиотик от групата на пеницилините. Използва се за лечение на бактериални инфекции.',
        activeIngredient: 'Амоксицилин',
        price: 12.99,
        stock: 50,
        imageUrl: '/images/amoxicillin.jpg',
        requiresPrescription: true,
        manufacturer: 'Antibiotic SA',
        categoryId: 2
      },
      {
        name: 'Метформин 850mg',
        description: 'Перорално антидиабетно средство за лечение на диабет тип 2.',
        activeIngredient: 'Метформин хидрохлорид',
        price: 8.50,
        stock: 60,
        imageUrl: '/images/metformin.jpg',
        requiresPrescription: true,
        manufacturer: 'Merck',
        categoryId: 2
      },
      {
        name: 'Омепразол 20mg',
        description: 'Инхибитор на протонната помпа. Намалява производството на стомашна киселина.',
        activeIngredient: 'Омепразол',
        price: 9.99,
        stock: 70,
        imageUrl: '/images/omeprazole.jpg',
        requiresPrescription: true,
        manufacturer: 'AstraZeneca',
        categoryId: 2
      },
      {
        name: 'Витамин C 1000mg',
        description: 'Високодозиран витамин С за укрепване на имунната система.',
        activeIngredient: 'Аскорбинова киселина',
        price: 11.99,
        stock: 200,
        imageUrl: '/images/vitamin-c.jpg',
        requiresPrescription: false,
        manufacturer: 'Walmark',
        categoryId: 3
      },
      {
        name: 'Витамин D3 2000 IU',
        description: 'Витамин D3 за здрави кости и имунна система.',
        activeIngredient: 'Холекалциферол',
        price: 14.99,
        stock: 120,
        imageUrl: '/images/vitamin-d.jpg',
        requiresPrescription: false,
        manufacturer: 'Solgar',
        categoryId: 3
      },
      {
        name: 'Омега-3 Рибено масло',
        description: 'Хранителна добавка с омега-3 мастни киселини за здраво сърце.',
        activeIngredient: 'EPA, DHA',
        price: 19.99,
        stock: 90,
        imageUrl: '/images/omega3.jpg',
        requiresPrescription: false,
        manufacturer: 'Nordic Naturals',
        categoryId: 3
      },
      {
        name: 'Мултивитамини за възрастни',
        description: 'Пълен комплекс от витамини и минерали за ежедневна употреба.',
        activeIngredient: 'Мултивитаминен комплекс',
        price: 16.99,
        stock: 110,
        imageUrl: '/images/multivitamin.jpg',
        requiresPrescription: false,
        manufacturer: 'Centrum',
        categoryId: 3
      },
      {
        name: 'Крем за лице с SPF 50',
        description: 'Слънцезащитен крем за лице с висока защита.',
        activeIngredient: 'Титанов диоксид',
        price: 22.99,
        stock: 60,
        imageUrl: '/images/sunscreen.jpg',
        requiresPrescription: false,
        manufacturer: 'La Roche-Posay',
        categoryId: 4
      },
      {
        name: 'Хидратиращ крем за ръце',
        description: 'Интензивен хидратиращ крем за сухи и напукани ръце.',
        activeIngredient: 'Глицерин, Шеа масло',
        price: 8.99,
        stock: 85,
        imageUrl: '/images/hand-cream.jpg',
        requiresPrescription: false,
        manufacturer: 'Neutrogena',
        categoryId: 4
      },
      {
        name: 'Антибактериален гел за ръце',
        description: 'Дезинфектант за ръце с 70% алкохол.',
        activeIngredient: 'Етанол 70%',
        price: 4.99,
        stock: 200,
        imageUrl: '/images/hand-gel.jpg',
        requiresPrescription: false,
        manufacturer: 'Dettol',
        categoryId: 4
      },
      {
        name: 'Дигитален термометър',
        description: 'Електронен термометър с бърз и точен резултат за 60 секунди.',
        activeIngredient: null,
        price: 15.99,
        stock: 40,
        imageUrl: '/images/thermometer.jpg',
        requiresPrescription: false,
        manufacturer: 'Omron',
        categoryId: 5
      },
      {
        name: 'Апарат за кръвно налягане',
        description: 'Автоматичен апарат за измерване на кръвно налягане за домашна употреба.',
        activeIngredient: null,
        price: 79.99,
        stock: 25,
        imageUrl: '/images/blood-pressure.jpg',
        requiresPrescription: false,
        manufacturer: 'Omron',
        categoryId: 5
      },
      {
        name: 'Пулсоксиметър',
        description: 'Уред за измерване на кислородната сатурация и пулса.',
        activeIngredient: null,
        price: 39.99,
        stock: 30,
        imageUrl: '/images/oximeter.jpg',
        requiresPrescription: false,
        manufacturer: 'Beurer',
        categoryId: 5
      },
      {
        name: 'Бебешко мляко NAN 1',
        description: 'Адаптирано мляко за кърмачета от 0 до 6 месеца.',
        activeIngredient: null,
        price: 29.99,
        stock: 45,
        imageUrl: '/images/baby-milk.jpg',
        requiresPrescription: false,
        manufacturer: 'Nestlé',
        categoryId: 6
      },
      {
        name: 'Бебешки пелени размер 3',
        description: 'Пелени за бебета с тегло 4-9 кг. Опаковка от 50 броя.',
        activeIngredient: null,
        price: 24.99,
        stock: 70,
        imageUrl: '/images/diapers.jpg',
        requiresPrescription: false,
        manufacturer: 'Pampers',
        categoryId: 6
      },
      {
        name: 'Бебешки крем против подсичане',
        description: 'Защитен крем за бебешка кожа против подсичане и раздразнения.',
        activeIngredient: 'Цинков оксид',
        price: 12.99,
        stock: 55,
        imageUrl: '/images/baby-cream.jpg',
        requiresPrescription: false,
        manufacturer: 'Sudocrem',
        categoryId: 6
      },
      {
        name: 'Лоратадин 10mg',
        description: 'Антихистаминово средство за лечение на алергии и сенна хрема.',
        activeIngredient: 'Лоратадин',
        price: 7.49,
        stock: 95,
        imageUrl: '/images/loratadine.jpg',
        requiresPrescription: false,
        manufacturer: 'Sopharma',
        categoryId: 1
      }
    ]);
    console.log(`✅ Products created: ${products.length}`);

    console.log('🎉 Database seeding completed successfully!');
    console.log('📋 Test accounts:');
    console.log('   Admin: admin@pharmacy.bg / admin123');
    console.log('   User:  user@test.bg / test123');
};

module.exports = seedData;

// Run directly if called as script (node seeders/seedData.js)
if (require.main === module) {
  (async () => {
    try {
      await sequelize.sync({ force: true });
      console.log('✅ Database synced');
      await seedData();
      process.exit(0);
    } catch (error) {
      console.error('❌ Seeding error:', error);
      process.exit(1);
    }
  })();
}
