class CreateTickets < ActiveRecord::Migration[8.1]
  def change
    create_table :tickets do |t|
      t.string :subject, null: false
      t.string :customer, null: false
      t.string :priority, null: false
      t.boolean :resolved, null: false
      t.timestamps
    end

  end
end
