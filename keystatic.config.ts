import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: { kind: 'local' },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      // KUNCI FORMAT DI SINI
      format: { 
        contentField: 'content',
      },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        subtitle: fields.text({ label: 'Subtitle' }),
        category: fields.text({ label: 'Category' }),
        year: fields.text({ label: 'Year' }),
        concept: fields.text({ label: 'Short Concept', multiline: true }),
        previewImage: fields.image({
          label: 'Preview Image',
          directory: 'public/assets/projects',
          publicPath: '/assets/projects/',
        }),
        gallery: fields.array(
          fields.image({
            label: 'Gallery Image',
            directory: 'public/assets/projects',
            publicPath: '/assets/projects/',
          }),
          { label: 'Project Gallery' }
        ),
        // Gunakan fields.document tapi pastikan format outputnya markdown
        content: fields.document({ 
          label: 'Detailed Description',
          formatting: true,
          dividers: true,
          links: true,
          images: {
            directory: 'public/assets/projects',
            publicPath: '/assets/projects/',
          },
        }),
      },
    }),
  },
});