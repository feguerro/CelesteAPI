function buildResourcePaths(
  resource: string,
  tag: string,
  schemaName: string,
  queryParams: Array<{ name: string; description: string; type?: string }> = [],
) {
  const baseParams = [
    {
      name: 'search',
      in: 'query',
      schema: { type: 'string' },
      description: 'Case-insensitive text search across primary fields',
    },
    ...queryParams.map((p) => ({
      name: p.name,
      in: 'query',
      schema: { type: p.type ?? 'string' },
      description: p.description,
    })),
  ];

  const idParam = {
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'string' },
  };

  return {
    [`/api/v1/${resource}`]: {
      get: {
        tags: [tag],
        summary: `List all ${resource}`,
        parameters: baseParams,
        responses: {
          '200': { description: `List of ${resource}` },
        },
      },
      post: {
        tags: [tag],
        summary: `Create a new ${resource.slice(0, -1)}`,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: `#/components/schemas/${schemaName}` },
            },
          },
        },
        responses: {
          '201': { description: 'Created successfully' },
          '400': { description: 'Validation error' },
          '409': { description: 'Duplicate ID' },
        },
      },
    },
    [`/api/v1/${resource}/{id}`]: {
      get: {
        tags: [tag],
        summary: `Get a ${resource.slice(0, -1)} by ID`,
        parameters: [idParam],
        responses: {
          '200': { description: 'Found' },
          '404': { description: 'Not found' },
        },
      },
      patch: {
        tags: [tag],
        summary: `Partially update a ${resource.slice(0, -1)}`,
        parameters: [idParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: `#/components/schemas/${schemaName}` },
            },
          },
        },
        responses: {
          '200': { description: 'Updated' },
          '400': { description: 'Validation error' },
          '404': { description: 'Not found' },
        },
      },
      put: {
        tags: [tag],
        summary: `Replace a ${resource.slice(0, -1)}`,
        parameters: [idParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: `#/components/schemas/${schemaName}` },
            },
          },
        },
        responses: {
          '200': { description: 'Replaced' },
          '400': { description: 'Validation error' },
          '404': { description: 'Not found' },
        },
      },
      delete: {
        tags: [tag],
        summary: `Delete a ${resource.slice(0, -1)}`,
        parameters: [idParam],
        responses: {
          '204': { description: 'Deleted' },
          '404': { description: 'Not found' },
        },
      },
    },
  };
}

export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Celeste Mountain API',
    version: '1.0.0',
    description:
      'RESTful API inspired by Celeste — featuring Chapters (A/B/C-Sides), Characters, Collectibles, Movement Mechanics, and Lena Raine Soundtrack metadata with full CRUD and JSON persistence.',
  },
  servers: [{ url: 'http://localhost:3000', description: 'Local development server' }],
  paths: {
    '/health': {
      get: {
        tags: ['System'],
        summary: 'Health check and collection counts',
        responses: { '200': { description: 'API is healthy' } },
      },
    },
    '/api/v1/reset': {
      post: {
        tags: ['System'],
        summary: 'Reset database to canonical Celeste seed data',
        responses: { '200': { description: 'Database reset' } },
      },
    },
    ...buildResourcePaths('chapters', 'Chapters', 'Chapter', [
      { name: 'hasBSide', description: 'Filter by B-Side availability', type: 'boolean' },
      { name: 'hasCSide', description: 'Filter by C-Side availability', type: 'boolean' },
    ]),
    ...buildResourcePaths('characters', 'Characters', 'Character', [
      { name: 'role', description: 'Filter by role (Protagonist, Antagonist, Ally, Mentor, NPC)' },
      { name: 'playable', description: 'Filter by playable status', type: 'boolean' },
    ]),
    ...buildResourcePaths('collectibles', 'Collectibles', 'Collectible', [
      { name: 'category', description: 'Filter by category (Strawberry, Heart, Cassette, Special)' },
      { name: 'rarity', description: 'Filter by rarity (Common, Uncommon, Rare, Legendary)' },
    ]),
    ...buildResourcePaths('mechanics', 'Mechanics', 'Mechanic', [
      { name: 'category', description: 'Filter by category (Core, Environmental, Advanced Tech)' },
      { name: 'difficulty', description: 'Filter by difficulty (Beginner, Intermediate, Advanced, Expert)' },
    ]),
    ...buildResourcePaths('soundtrack', 'Soundtrack', 'SoundtrackTrack', [
      { name: 'chapterId', description: 'Filter by chapter ID (e.g. ch-1)' },
      { name: 'side', description: 'Filter by side (A-Side, B-Side, C-Side, Menu, Cutscene)' },
    ]),
  },
  components: {
    schemas: {
      Chapter: {
        type: 'object',
        required: ['number', 'name', 'subtitle', 'description', 'redStrawberries', 'hasCassette', 'hasBSide', 'hasCSide', 'themeColor'],
        properties: {
          id: { type: 'string', example: 'ch-10' },
          number: { type: 'integer', example: 10 },
          name: { type: 'string', example: 'Summit Epilogue' },
          subtitle: { type: 'string', example: 'Chapter 10 — Above the clouds' },
          description: { type: 'string' },
          redStrawberries: { type: 'integer', example: 12 },
          hasCassette: { type: 'boolean', example: true },
          hasBSide: { type: 'boolean', example: true },
          hasCSide: { type: 'boolean', example: false },
          themeColor: { type: 'string', example: '#4A90E2' },
          sides: { type: 'array', items: { type: 'object' } },
        },
      },
      Character: {
        type: 'object',
        required: ['name', 'role', 'playable', 'debutChapterId', 'description', 'iconicQuote'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string', example: 'Madeline' },
          role: { type: 'string', enum: ['Protagonist', 'Antagonist', 'Ally', 'Mentor', 'NPC'] },
          playable: { type: 'boolean', example: true },
          debutChapterId: { type: 'string', example: 'ch-1' },
          description: { type: 'string' },
          abilities: { type: 'array', items: { type: 'string' } },
          iconicQuote: { type: 'string' },
        },
      },
      Collectible: {
        type: 'object',
        required: ['name', 'category', 'rarity', 'description', 'unlockRequirement'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string', example: 'Golden Strawberry' },
          category: { type: 'string', enum: ['Strawberry', 'Heart', 'Cassette', 'Special'] },
          chapterId: { type: 'string', nullable: true },
          rarity: { type: 'string', enum: ['Common', 'Uncommon', 'Rare', 'Legendary'] },
          description: { type: 'string' },
          unlockRequirement: { type: 'string' },
        },
      },
      Mechanic: {
        type: 'object',
        required: ['name', 'category', 'difficulty', 'introducedChapterId', 'description', 'inputHint'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string', example: 'Wavedash' },
          category: { type: 'string', enum: ['Core', 'Environmental', 'Advanced Tech'] },
          difficulty: { type: 'string', enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
          introducedChapterId: { type: 'string', example: 'ch-9' },
          description: { type: 'string' },
          inputHint: { type: 'string' },
        },
      },
      SoundtrackTrack: {
        type: 'object',
        required: ['title', 'side', 'durationSeconds', 'mood'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string', example: 'First Steps' },
          composer: { type: 'string', example: 'Lena Raine' },
          chapterId: { type: 'string', nullable: true, example: 'ch-1' },
          side: { type: 'string', enum: ['A-Side', 'B-Side', 'C-Side', 'Menu', 'Cutscene'] },
          durationSeconds: { type: 'integer', example: 219 },
          bpm: { type: 'integer', nullable: true, example: 112 },
          mood: { type: 'string', example: 'Hopeful, Crisp, Determined' },
        },
      },
    },
  },
};
