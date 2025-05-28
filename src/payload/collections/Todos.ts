import { CollectionConfig } from "payload";

export const Todos: CollectionConfig = {
  slug: 'todos',
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true
  },
  fields: [
    {
      name: 'heading1',
      type: 'text',
      required: true
    },
    {
      name: 'completed',
      type: 'checkbox',
      required: false
    },
    {
      name: 'createdAt',
      type: 'date',
      defaultValue: new Date()
    },
    {
      name: 'updatedAt',
      type: 'date',
      defaultValue: new Date()
    },
    {
      name: 'description',
      type: 'richText',
      required: false
    },
    {
      name: 'images or videos',
      type: "upload",
      relationTo: 'media'
    }
  ]
}