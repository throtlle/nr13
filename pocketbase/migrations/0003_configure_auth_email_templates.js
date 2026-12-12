migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')

    users.verificationTemplate = {
      subject: 'Confirme seu e-mail na INSPRESSÃO',
      body: '<p>Olá,</p><p>Obrigado por criar sua conta na INSPRESSÃO.</p><p><a class="btn" href="{APP_URL}/verificar-email?token={TOKEN}" target="_blank" rel="noopener">Verificar meu e-mail</a></p><p>Se você não criou esta conta, ignore esta mensagem.</p>',
    }
    users.resetPasswordTemplate = {
      subject: 'Redefina sua senha da INSPRESSÃO',
      body: '<p>Olá,</p><p>Recebemos uma solicitação para redefinir sua senha.</p><p><a class="btn" href="{APP_URL}/redefinir-senha?token={TOKEN}" target="_blank" rel="noopener">Criar nova senha</a></p><p>Se você não fez esta solicitação, ignore esta mensagem.</p>',
    }
    users.confirmEmailChangeTemplate = {
      subject: 'Confirme seu novo e-mail na INSPRESSÃO',
      body: '<p>Olá,</p><p>Confirme o novo endereço de e-mail da sua conta.</p><p><a class="btn" href="{APP_URL}/confirmar-troca-email?token={TOKEN}" target="_blank" rel="noopener">Confirmar novo e-mail</a></p><p>Se você não solicitou esta alteração, proteja sua conta e ignore esta mensagem.</p>',
    }
    app.save(users)
  },
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    users.verificationTemplate = {
      subject: 'Verify your {APP_NAME} email',
      body: '<p>Hello,</p><p>Thank you for joining us at {APP_NAME}.</p><p><a class="btn" href="{APP_URL}/_/#/auth/confirm-verification/{TOKEN}" target="_blank" rel="noopener">Verify</a></p>',
    }
    users.resetPasswordTemplate = {
      subject: 'Reset your {APP_NAME} password',
      body: '<p>Hello,</p><p><a class="btn" href="{APP_URL}/_/#/auth/confirm-password-reset/{TOKEN}" target="_blank" rel="noopener">Reset password</a></p>',
    }
    users.confirmEmailChangeTemplate = {
      subject: 'Confirm your {APP_NAME} new email address',
      body: '<p>Hello,</p><p><a class="btn" href="{APP_URL}/_/#/auth/confirm-email-change/{TOKEN}" target="_blank" rel="noopener">Confirm email</a></p>',
    }
    app.save(users)
  },
)
