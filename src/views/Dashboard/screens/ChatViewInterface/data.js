var json = {
    `e`: `facturagpt: 1.1.0
    info:
    title: NWS API
    description: description API
    version: 1.1.0
    servers:
    url: https:/api.weather.gov
    description: description API
    paths:
    /points/{latitude || 0},{longitude || 0}:
    get:
    summary: Returns the nearest weather station
    description: Returns the nearest weather station
    parameters:
    name: office
    in: path
    required: true
    schema:
    type: string
    description: Weather`
}