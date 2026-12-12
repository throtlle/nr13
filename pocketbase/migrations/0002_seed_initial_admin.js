migrate(
  (app) => {
    try {
      app.findAuthRecordByEmail('_pb_users_auth_', 'wdssouza@gmail.com')
      return
    } catch (_) {}

    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const admin = new Record(users)
    admin.setEmail('wdssouza@gmail.com')
    admin.setPassword('Skip@Pass')
    admin.setVerified(true)
    admin.set('name', 'Administrador INSPRESSÃO')
    app.save(admin)
  },
  (app) => {
    try {
      const admin = app.findAuthRecordByEmail('_pb_users_auth_', 'wdssouza@gmail.com')
      app.delete(admin)
    } catch (_) {}
  },
)
