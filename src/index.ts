private createServer(): McpServer {
  const server = new McpServer(
    {
      name: 'open-meteo-mcp-server',
      version: pkg.version,
    },
    {
      capabilities: {
        tools: {},
      },
      instructions: SERVER_INSTRUCTIONS,
    },
  );

  // Tool 1
  this.registerReadOnlyTool(
    server,
    WEATHER_FORECAST_TOOL,
    ForecastParamsSchema,
    (params: ForecastParams, signal) =>
      this.client.getForecast(params, signal),
  );

  // Tool 2
  this.registerReadOnlyTool(
    server,
    GEOCODING_TOOL,
    GeocodingParamsSchema,
    (params: GeocodingParams, signal) =>
      this.client.getGeocoding(params, signal),
  );

  return server;
}
