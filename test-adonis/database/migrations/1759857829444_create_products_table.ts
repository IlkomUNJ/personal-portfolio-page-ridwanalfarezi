import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'products'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('name').notNullable()
      table.string('icon').notNullable()
      table.integer('price').notNullable()
      table.string('category').notNullable()
      table.string('badge').nullable()
      table.text('description').notNullable()
      table.text('ingredients').notNullable() // JSON string array

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
