import { defineConfig } from 'tsdown'
import { dshClientPackage } from '../../build/dsh-package.ts'

export default defineConfig(dshClientPackage({
  id: '@panda-ai/dsh-connect',
  external: ['@deepseek-ai/dsh-client-connection/client', '@deepseek-ai/dsh-client-ui-settings/client'],
}))
