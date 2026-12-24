Rails.application.routes.draw do
  scope :api do
    resources :tickets, only: [:index] do
      patch :resolve, on: :member
    end

  end
end
