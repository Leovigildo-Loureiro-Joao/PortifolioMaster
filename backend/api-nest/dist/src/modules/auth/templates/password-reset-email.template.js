"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPasswordResetEmailTemplate = buildPasswordResetEmailTemplate;
function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        };
        return entities[character];
    });
}
function buildPasswordResetEmailTemplate(code, name = 'Olá') {
    const safeName = escapeHtml(name);
    return {
        text: [
            `Olá, ${name}!`,
            '',
            'Recebemos um pedido para redefinir a senha da sua conta.',
            `Use este código para continuar: ${code}`,
            'O código expira em 10 minutos e só pode ser utilizado uma vez.',
            '',
            'Se não solicitou esta alteração, ignore este email.',
            '',
            'Equipe Jaqueline Ngulo',
        ].join('\r\n'),
        html: `<!doctype html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Redefinição de senha | Portfólio Jaqueline Ngulo</title>
  </head>
  <body style="margin:0;padding:32px 16px;background-color:#f5f3f0;font-family:Arial,Helvetica,sans-serif;color:#292524;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;">
      <tr><td style="height:6px;background-color:#a85567;font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr>
        <td style="padding:36px 40px 40px;">
          <p style="margin:0 0 28px;color:#a85567;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Portfólio Jaqueline Ngulo</p>
          <h1 style="margin:0 0 16px;color:#292524;font-size:30px;line-height:1.25;font-weight:600;">Redefinição de senha</h1>
          <p style="margin:0 0 24px;color:#57534e;font-size:16px;line-height:1.7;">Olá, ${safeName}! Use o código abaixo para confirmar que tem acesso ao email desta conta.</p>
          <p style="margin:0 0 24px;padding:18px;border-radius:8px;background-color:#f5f3f0;color:#8f4052;font-size:28px;font-weight:bold;letter-spacing:8px;text-align:center;">${code}</p>
          <p style="margin:0 0 24px;color:#78716c;font-size:13px;line-height:1.6;">O código expira em 10 minutos e só pode ser utilizado uma vez. Se não solicitou esta alteração, ignore este email.</p>
          <p style="margin:0;color:#57534e;font-size:15px;line-height:1.7;">Equipe Jaqueline Ngulo</p>
        </td>
      </tr>
      <tr><td style="padding:18px 40px;background-color:#faf9f7;color:#78716c;font-size:12px;line-height:1.6;">Portfólio Jaqueline Ngulo</td></tr>
    </table>
  </body>
</html>`,
    };
}
//# sourceMappingURL=password-reset-email.template.js.map