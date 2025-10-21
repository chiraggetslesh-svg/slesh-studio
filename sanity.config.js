import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  // title: 'slesh-backend',
  title: 'slesh-studio',

  // projectId: 'sy9kyo6d',
  projectId: 'cdsx3ubn',

  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
