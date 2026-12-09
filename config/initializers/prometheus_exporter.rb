# frozen_string_literal: true

if ENV['PIRTCH_PROMETHEUS_EXPORTER_ENABLED'] == 'true'
  require 'prometheus_exporter'
  require 'prometheus_exporter/middleware'

  if ENV['PIRTCH_PROMETHEUS_EXPORTER_LOCAL'] == 'true'
    require 'pirtch/prometheus_exporter/local_server'

    # bind is the address, on which the webserver will listen
    # port is the port that will provide the /metrics route
    Pirtch::PrometheusExporter::LocalServer.bind = ENV.fetch('PIRTCH_PROMETHEUS_EXPORTER_HOST', 'localhost')
    Pirtch::PrometheusExporter::LocalServer.port = ENV.fetch('PIRTCH_PROMETHEUS_EXPORTER_PORT', '9394').to_i
  end

  if ENV['PIRTCH_PROMETHEUS_EXPORTER_WEB_DETAILED_METRICS'] == 'true'
    # Optional, as those metrics might generate extra overhead and be redundant with what OTEL provides
    # Per-action/controller request stats like HTTP status and timings
    Rails.application.middleware.unshift PrometheusExporter::Middleware
  else
    # Include stripped down version of PrometheusExporter::Middleware that only collects queue time
    require 'pirtch/middleware/prometheus_queue_time'
    Rails.application.middleware.unshift Pirtch::Middleware::PrometheusQueueTime, instrument: false
  end
end
