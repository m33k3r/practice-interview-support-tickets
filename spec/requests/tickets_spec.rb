require_relative "../rails_helper"

RSpec.describe "Support inbox", type: :request do
  let!(:record) { Ticket.create!(subject: "Duplicate invoice", customer: "River Co", priority: "High", resolved: false) }


  it "lists the saved ticket" do
    get "/api/tickets"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "resolves a customer issue" do
    patch "/api/tickets/#{record.id}/resolve"
    expect(record.reload.resolved).to be(true)
  end
end
