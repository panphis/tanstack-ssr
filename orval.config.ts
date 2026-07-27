import { defineConfig } from 'orval'

const OPENAPI_URL =
  process.env.OPENAPI_URL ?? 'http://localhost:4000/api-json'

/** 将 NestJS 默认 operationId（如 PostController_findAll）转为语义化命名 */
function formatOperationName(operationId?: string): string {
  if (!operationId) return 'unknown'

  const match = operationId.match(/^(\w+)Controller_(.+)$/)
  if (!match) return operationId

  const [, resource, action] = match

  const actionMap: Record<string, string> = {
    create: `create${resource}`,
    findAll: `list${resource}s`,
    findOne: `get${resource}`,
    update: `update${resource}`,
    remove: `delete${resource}`,
    getHealth: 'getHealth',
  }

  return actionMap[action] ?? `${action}${resource}`
}

export default defineConfig({
  nestBackend: {
    input: {
      target: OPENAPI_URL,
    },
    output: {
      mode: 'tags-split',
      target: 'src/hooks/react-query/orval',
      schemas: 'src/types/orval',
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      indexFiles: true,
      override: {
        mutator: {
          path: './src/lib/axios.ts',
          name: 'apiClient',
        },
        operationName: (operation) =>
          formatOperationName(
            (operation as { operationId?: string }).operationId,
          ),
        query: {
          useInfinite: false,
        },
      },
    },
  },
})
