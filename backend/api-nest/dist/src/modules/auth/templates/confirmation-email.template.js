"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildConfirmationEmailTemplate = buildConfirmationEmailTemplate;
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
function buildConfirmationEmailTemplate(confirmationUrl, name = 'Olá') {
    const safeUrl = escapeHtml(confirmationUrl);
    const safeName = escapeHtml(name);
    return {
        text: [
            `Olá, ${name}!`,
            '',
            'Falta apenas um passo para concluir a criação da sua conta no Portfólio Jaqueline Ngulo.',
            'Acesse o link abaixo para confirmar seu email:',
            confirmationUrl,
            '',
            'Este link é temporário e só pode ser utilizado uma vez.',
            '',
            'Obrigada,',
            'Equipe Jaqueline Ngulo',
        ].join('\r\n'),
        html: `<!doctype html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirme seu email | Portfólio Jaqueline Ngulo</title>
  </head>
  <body style="margin:0;padding:32px 16px;background-color:#f5f3f0;font-family:Arial,Helvetica,sans-serif;color:#292524;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="height:6px;background-color:#a85567;font-size:0;line-height:0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:36px 40px 40px;">
          <p style="margin:0 0 28px;color:#a85567;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Portfólio Jaqueline Ngulo</p>
          <h1 style="margin:0 0 16px;color:#292524;font-size:30px;line-height:1.25;font-weight:600;">Confirme seu email</h1>
          <p style="margin:0 0 24px;color:#57534e;font-size:16px;line-height:1.7;">Olá, ${safeName}! Falta apenas um passo para concluir a criação da sua conta. Confirme seu endereço de email pelo botão abaixo.</p>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 26px;">
            <tr>
              <td align="center" style="border-radius:8px;background-color:#a85567;">
                <a href="${safeUrl}" style="display:inline-block;padding:15px 26px;border:1px solid #a85567;border-radius:8px;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none;">Confirmar meu email</a>
              </td>
            </tr>
          </table>
          <p style="margin:0 0 8px;color:#78716c;font-size:13px;line-height:1.6;">Se o botão não funcionar, copie e cole este link no navegador:</p>
          <p style="margin:0 0 24px;overflow-wrap:anywhere;color:#8f4052;font-size:13px;line-height:1.6;"><a href="${safeUrl}" style="color:#8f4052;">${safeUrl}</a></p>
          <p style="margin:0 0 24px;color:#78716c;font-size:13px;line-height:1.6;">Este link é temporário e só pode ser utilizado uma vez. Se você não criou esta conta, pode ignorar esta mensagem.</p>
          <p style="margin:0;color:#57534e;font-size:15px;line-height:1.7;">Obrigada,<br><strong style="color:#292524;">Equipe Jaqueline Ngulo</strong></p>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 40px;background-color:#faf9f7;color:#78716c;font-size:12px;line-height:1.6;">Portfólio Jaqueline Ngulo</td>
      </tr>
    </table>
  </body>
</html>`,
    };
}
//# sourceMappingURL=confirmation-email.template.js.map