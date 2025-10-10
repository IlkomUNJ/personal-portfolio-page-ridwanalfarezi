import Product from '#models/product'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Clear existing products
    await Product.query().delete()

    // Insert default products
    await Product.createMany([
      {
        name: 'Nasi Katsu',
        icon: '🍱',
        price: 22000,
        category: 'ricebowl',
        badge: 'popular',
        description:
          'Nasi hangat dengan katsu ayam crispy, dilengkapi sayuran segar dan saus special. Pilihan favorit pelanggan!',
        ingredients: ['Nasi Putih', 'Ayam Katsu Crispy', 'Sayuran Segar', 'Saus Katsu Special'],
      },
      {
        name: 'Nasi Telur Balado',
        icon: '🍳',
        price: 18000,
        category: 'ricebowl',
        badge: 'healthy',
        description:
          'Nasi dengan telur balado pedas manis, cocok untuk yang suka rasa pedas dengan harga terjangkau.',
        ingredients: ['Nasi Putih', 'Telur Rebus', 'Sambal Balado', 'Kerupuk'],
      },
      {
        name: 'Nasi Ayam Rica',
        icon: '🍗',
        price: 20000,
        category: 'ricebowl',
        badge: 'spicy',
        description:
          'Ayam rica-rica pedas dengan bumbu khas Manado yang menggugah selera. Pedasnya mantap!',
        ingredients: ['Nasi Putih', 'Ayam Rica-Rica', 'Sambal Rica', 'Lalapan'],
      },
      {
        name: 'Nasi Geprek',
        icon: '🔥',
        price: 19000,
        category: 'ricebowl',
        badge: 'popular',
        description:
          'Ayam goreng crispy yang digeprek dengan sambal level pedasnya bisa request. Best seller kami!',
        ingredients: ['Nasi Putih', 'Ayam Goreng Crispy', 'Sambal Geprek', 'Timun'],
      },
      {
        name: 'Paket Hemat A',
        icon: '📦',
        price: 25000,
        category: 'paket',
        badge: 'premium',
        description:
          'Paket lengkap dengan nasi, lauk pilihan, sayur, dan minuman. Hemat dan mengenyangkan!',
        ingredients: [
          'Nasi Putih',
          'Ayam/Ikan Pilihan',
          'Sayur Sop',
          'Sambal',
          'Kerupuk',
          'Es Teh Manis',
        ],
      },
      {
        name: 'Paket Hemat B',
        icon: '🎁',
        price: 28000,
        category: 'paket',
        badge: 'popular',
        description:
          'Paket premium dengan 2 lauk pilihan, lebih lengkap dan pasti puas. Cocok untuk makan siang!',
        ingredients: [
          'Nasi Putih',
          '2 Lauk Pilihan',
          'Sayur',
          'Tahu/Tempe',
          'Sambal',
          'Kerupuk',
          'Minuman',
        ],
      },
      {
        name: 'Es Teh Manis',
        icon: '🧋',
        price: 5000,
        category: 'minuman',
        badge: null,
        description: 'Minuman segar teh manis dingin, cocok untuk menemani makan Anda.',
        ingredients: ['Teh', 'Gula', 'Es Batu'],
      },
      {
        name: 'Jus Jeruk',
        icon: '🍊',
        price: 10000,
        category: 'minuman',
        badge: null,
        description: 'Jus jeruk segar tanpa pengawet, kaya vitamin C untuk kesehatan Anda.',
        ingredients: ['Jeruk Segar', 'Gula', 'Air', 'Es Batu'],
      },
    ])
  }
}
