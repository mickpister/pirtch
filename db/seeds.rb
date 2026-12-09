# frozen_string_literal: true

Chewy.strategy(:pirtch) do
  Rails.root.glob('db/seeds/*.rb').each do |seed|
    load seed
  end
end
