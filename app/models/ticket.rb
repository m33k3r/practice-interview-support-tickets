class Ticket < ApplicationRecord
  validates :subject, :customer, presence: true
  validates :priority, inclusion: { in: %w[Normal High] }
end
