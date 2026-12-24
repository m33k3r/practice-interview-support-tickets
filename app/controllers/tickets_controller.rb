class TicketsController < ApplicationController
  def index
    render json: Ticket.order(:id)
  end

  def resolve
    ticket = Ticket.find(params[:id])
    ticket.update!(resolved: true)
    render json: ticket
  end

end
