import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Article',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()}),
    defineField({name: 'author', title: 'Author name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'authorLinkedIn', type: 'url'}),
    defineField({name: 'topic', type: 'string'}),
    defineField({name: 'publishedAt', type: 'datetime'}),
    defineField({name: 'mainImage', type: 'image', options: {hotspot: true}}),
    defineField({name: 'excerpt', type: 'text', rows: 3}),
    defineField({name: 'body', type: 'array', of: [{type: 'block'}, {type: 'image'}]}),
    defineField({name: 'pdfFile', title: 'PDF (instead of writing the body)', type: 'file', options: {accept: '.pdf'}}),
  ],
})