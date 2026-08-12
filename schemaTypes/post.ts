import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'contentType',
      title: 'Content Type',
      type: 'string',
      description: 'Determines which Insights tab this shows under and how its card CTA reads. Existing posts without this set are treated as "Blog".',
      options: {
        list: [
          {title: 'Blog', value: 'Blog'},
          {title: 'Case Study', value: 'Case Study'},
          {title: 'PR', value: 'PR'},
          {title: 'Webinar', value: 'Webinar'},
          {title: 'E-book', value: 'E-book'},
        ],
        layout: 'dropdown',
      },
      initialValue: 'Blog',
    }),

    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: {type: 'author'},
    }),

    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: {type: 'category'}}],
    }),

    // ---------- Content-type-specific fields ----------
    // All optional. Shown/hidden in the Studio based on the selected
    // Content Type above so editors only see fields relevant to what
    // they're creating.
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      description: 'For PR: link to the external publication. For Webinar: registration or watch/recording link. Optional — falls back to this post’s own page if left blank.',
      hidden: ({document}) => document?.contentType !== 'PR' && document?.contentType !== 'Webinar',
    }),

    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'datetime',
      description: 'Optional. The webinar’s live date/time, if different from Published At.',
      hidden: ({document}) => document?.contentType !== 'Webinar',
    }),

    defineField({
      name: 'downloadUrl',
      title: 'Download URL',
      type: 'url',
      description: 'Link to the e-book file (PDF, etc). Optional — falls back to this post’s own page if left blank.',
      hidden: ({document}) => document?.contentType !== 'E-book',
    }),

    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),

    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
    }),

    // SEO
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: false,
      },
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
          description:
            'SEO title. Keep it around 50–60 characters.',
          validation: (Rule) =>
            Rule.max(60).warning(
              'For SEO, try to keep the meta title around 50–60 characters.',
            ),
        }),

        defineField({
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
          description:
            'SEO description. Keep it around 150–160 characters.',
          validation: (Rule) =>
            Rule.max(160).warning(
              'For SEO, try to keep the meta description around 150–160 characters.',
            ),
        }),

        defineField({
          name: 'canonicalUrl',
          title: 'Canonical URL',
          type: 'url',
          description:
            'Optional. Only set this if this article is republished from elsewhere or you need to point search engines at a different URL than the default one.',
        }),

        defineField({
          name: 'noIndex',
          title: 'Hide from search engines (noindex)',
          type: 'boolean',
          description: 'Optional. Turn on to stop search engines from indexing this article.',
          initialValue: false,
        }),
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      contentType: 'contentType',
      media: 'mainImage',
    },

    prepare(selection) {
      const {author, contentType} = selection
      const subtitle = [contentType || 'Blog', author && `by ${author}`].filter(Boolean).join(' — ')

      return {
        ...selection,
        subtitle,
      }
    },
  },
})