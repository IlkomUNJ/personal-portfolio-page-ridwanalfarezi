import Product from '#models/product'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProductsController {
  // Get all products
  async index({ response }: HttpContext) {
    const products = await Product.all()
    return response.json(products)
  }

  // Get single product
  async show({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    return response.json(product)
  }

  // Create new product
  async store({ request, response }: HttpContext) {
    const data = request.only([
      'name',
      'icon',
      'price',
      'category',
      'badge',
      'description',
      'ingredients',
    ])

    const product = await Product.create(data)
    return response.json(product)
  }

  // Update product
  async update({ params, request, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    const data = request.only([
      'name',
      'icon',
      'price',
      'category',
      'badge',
      'description',
      'ingredients',
    ])

    product.merge(data)
    await product.save()

    return response.json(product)
  }

  // Delete product
  async destroy({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    await product.delete()

    return response.json({ message: 'Product deleted successfully' })
  }

  // Search products
  async search({ request, response }: HttpContext) {
    const { query, category, minPrice, maxPrice } = request.qs()

    let productsQuery = Product.query()

    if (query) {
      productsQuery = productsQuery.where((builder) => {
        builder.whereLike('name', `%${query}%`).orWhereLike('description', `%${query}%`)
      })
    }

    if (category) {
      productsQuery = productsQuery.where('category', category)
    }

    if (minPrice) {
      productsQuery = productsQuery.where('price', '>=', minPrice)
    }

    if (maxPrice) {
      productsQuery = productsQuery.where('price', '<=', maxPrice)
    }

    const products = await productsQuery
    return response.json(products)
  }
}
