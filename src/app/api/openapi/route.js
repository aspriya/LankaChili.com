// OpenAPI JSON spec for Swagger UI
export async function GET() {
  const spec = {
    openapi: '3.0.3',
    info: {
      title: 'Chili Predictor API',
      version: '1.0.0',
      description: 'API for predictions and chili sales',
    },
    servers: [{ url: '/' }],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
        },
      },
    },
    tags: [
      { name: 'predictions' },
      { name: 'sales' },
      { name: 'meta' },
    ],
    paths: {
      '/api/predict': {
        post: {
          tags: ['predictions'],
          summary: 'Predict chili buy/sell prices',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    category: { type: 'string' },
                    month: { type: 'string', format: 'date' },
                  },
                  required: ['category', 'month'],
                },
              },
            },
          },
          responses: {
            '200': {
              description: 'Prediction result',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      category: { type: 'string' },
                      month: { type: 'string', format: 'date' },
                      prediction: {
                        type: 'object',
                        properties: { buy: { type: 'number' }, sell: { type: 'number' } },
                      },
                      history: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            monthOffset: { type: 'integer' },
                            buy: { type: 'number' },
                            sell: { type: 'number' },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      '/api/sales': {
        get: {
          tags: ['sales'],
          summary: 'List sales',
          parameters: [
            { name: 'category', in: 'query', schema: { type: 'string' } },
            { name: 'district', in: 'query', schema: { type: 'string' } },
          ],
          responses: { '200': { description: 'OK' } },
        },
        post: {
          tags: ['sales'],
          summary: 'Create a sale',
          security: [{ ApiKeyAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    category: { type: 'string' },
                    amountKg: { type: 'number' },
                    pricePerKg: { type: 'number' },
                    location: {
                      type: 'object',
                      properties: {
                        district: { type: 'string' },
                        town: { type: 'string' },
                      },
                    },
                    phone: { type: 'string' },
                    notes: { type: 'string' },
                  },
                  required: ['category', 'amountKg', 'pricePerKg', 'location', 'phone'],
                },
              },
            },
          },
          responses: { '201': { description: 'Created' } },
        },
      },
      '/api/sales/{id}': {
        get: { tags: ['sales'], summary: 'Get sale by id', parameters: [{ name: 'id', in: 'path', required: true }], responses: { '200': { description: 'OK' }, '404': { description: 'Not found' } } },
        patch: { tags: ['sales'], summary: 'Update sale', security: [{ ApiKeyAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true }], responses: { '200': { description: 'OK' } } },
        delete: { tags: ['sales'], summary: 'Delete sale', security: [{ ApiKeyAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true }], responses: { '204': { description: 'No Content' } } },
      },
      '/api/categories': { get: { tags: ['meta'], summary: 'List chili categories', responses: { '200': { description: 'OK' } } } },
      '/api/locations': { get: { tags: ['meta'], summary: 'List districts', responses: { '200': { description: 'OK' } } } },
    },
  }
  return Response.json(spec)
}
