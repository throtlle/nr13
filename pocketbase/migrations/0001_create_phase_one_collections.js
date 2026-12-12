migrate(
  (app) => {
    let contactsExists = false
    try {
      app.findCollectionByNameOrId('contacts')
      contactsExists = true
    } catch (_) {}

    if (!contactsExists) {
      const contacts = new Collection({
        name: 'contacts',
        type: 'base',
        listRule: null,
        viewRule: null,
        createRule: '',
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: 'name', type: 'text', required: true, min: 2, max: 120 },
          { name: 'email', type: 'email', required: true },
          { name: 'subject', type: 'text', required: true, min: 3, max: 160 },
          { name: 'message', type: 'text', required: true, min: 10, max: 5000 },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: ['CREATE INDEX idx_contacts_created ON contacts (created DESC)'],
      })
      app.save(contacts)
    }

    let coursesExists = false
    try {
      app.findCollectionByNameOrId('courses')
      coursesExists = true
    } catch (_) {}

    if (!coursesExists) {
      const courses = new Collection({
        name: 'courses',
        type: 'base',
        listRule: 'published = true',
        viewRule: 'published = true',
        createRule: null,
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: 'title', type: 'text', required: true, min: 3, max: 180 },
          {
            name: 'slug',
            type: 'text',
            required: true,
            min: 3,
            max: 180,
            pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
          },
          { name: 'category', type: 'text', required: true, max: 120 },
          {
            name: 'cover',
            type: 'file',
            maxSelect: 1,
            maxSize: 5242880,
            mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
            thumbs: ['640x360'],
          },
          { name: 'short_description', type: 'text', required: true, min: 20, max: 360 },
          { name: 'description', type: 'text', required: true, min: 20, max: 8000 },
          { name: 'objectives', type: 'text', max: 5000 },
          { name: 'target_audience', type: 'text', max: 3000 },
          { name: 'workload', type: 'number', min: 0, max: 2000 },
          { name: 'syllabus', type: 'json', maxSize: 200000 },
          { name: 'prerequisites', type: 'text', max: 3000 },
          { name: 'instructor', type: 'text', max: 180 },
          { name: 'modules', type: 'json', maxSize: 300000 },
          { name: 'materials', type: 'json', maxSize: 200000 },
          { name: 'assessments', type: 'text', max: 3000 },
          { name: 'completion_criteria', type: 'text', max: 3000 },
          { name: 'published', type: 'bool' },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: [
          'CREATE UNIQUE INDEX idx_courses_slug ON courses (slug)',
          'CREATE INDEX idx_courses_published ON courses (published)',
          'CREATE INDEX idx_courses_created ON courses (created DESC)',
        ],
      })
      app.save(courses)
    }
  },
  (app) => {
    try {
      const courses = app.findCollectionByNameOrId('courses')
      app.delete(courses)
    } catch (_) {}
    try {
      const contacts = app.findCollectionByNameOrId('contacts')
      app.delete(contacts)
    } catch (_) {}
  },
)
