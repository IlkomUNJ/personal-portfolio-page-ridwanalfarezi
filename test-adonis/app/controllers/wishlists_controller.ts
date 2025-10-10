import Product from '#models/product'
import Wishlist from '#models/wishlist'
import type { HttpContext } from '@adonisjs/core/http'

export default class WishlistsController {
  // Get user's wishlist
  async index({ session, response }: HttpContext) {
    const sessionId = session.sessionId || 'guest'

    const wishlists = await Wishlist.query().where('userSession', sessionId).preload('product')

    const products = wishlists.map((wishlist) => wishlist.product)

    return response.json(products)
  }

  // Add product to wishlist
  async store({ request, session, response }: HttpContext) {
    const { productId } = request.only(['productId'])
    const sessionId = session.sessionId || 'guest'

    // Check if product exists
    const product = await Product.findOrFail(productId)

    // Check if already in wishlist
    const existing = await Wishlist.query()
      .where('productId', productId)
      .where('userSession', sessionId)
      .first()

    if (existing) {
      return response.conflict({ message: 'Product already in wishlist' })
    }

    // Add to wishlist
    await Wishlist.create({
      productId: productId,
      userSession: sessionId,
    })

    return response.json({ message: 'Product added to wishlist', product })
  }

  // Remove product from wishlist
  async destroy({ params, session, response }: HttpContext) {
    const sessionId = session.sessionId || 'guest'

    const wishlist = await Wishlist.query()
      .where('productId', params.id)
      .where('userSession', sessionId)
      .firstOrFail()

    await wishlist.delete()

    return response.json({ message: 'Product removed from wishlist' })
  }

  // Clear all wishlist items
  async clear({ session, response }: HttpContext) {
    const sessionId = session.sessionId || 'guest'

    await Wishlist.query().where('userSession', sessionId).delete()

    return response.json({ message: 'Wishlist cleared' })
  }

  // Get wishlist count
  async count({ session, response }: HttpContext) {
    const sessionId = session.sessionId || 'guest'

    const count = await Wishlist.query().where('userSession', sessionId).count('* as total')

    return response.json({ count: count[0].$extras.total })
  }
}
