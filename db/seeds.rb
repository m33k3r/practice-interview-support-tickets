if Rails.env.development? && Ticket.none?
  Ticket.create!(subject: "Duplicate invoice", customer: "River Co", priority: "High", resolved: false)
  Ticket.create!(subject: "Export request", customer: "Alder", priority: "Normal", resolved: false)
  Ticket.create!(subject: "Login blocked", customer: "Otter", priority: "High", resolved: true)
  Ticket.create!(subject: "Missing receipt", customer: "River Co", priority: "Normal", resolved: false)
end
