"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testEmailHtml = exports.testEmailText = void 0;
exports.testEmailText = [
    'Olá!',
    '',
    'Este é um email de teste do Portfólio Jaqueline Ngulo.',
    'A integração de envio de emails está funcionando corretamente.',
    '',
    'Obrigada,',
    'Equipe Jaqueline Ngulo',
].join('\r\n');
exports.testEmailHtml = `<!doctype html>
<html lang="pt">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Teste de email | Portfólio Jaqueline Ngulo</title>
  </head>
  <body style="margin:0;padding:32px 16px;background-color:#f5f3f0;font-family:Arial,Helvetica,sans-serif;color:#292524;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="height:6px;background-color:#a85567;font-size:0;line-height:0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:36px 40px 40px;">
          <p style="margin:0 0 28px;color:#a85567;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Portfólio Jaqueline Ngulo</p>
          <p style="display:inline-block;margin:0 0 18px;padding:7px 12px;border-radius:20px;background-color:#fcecef;color:#8f4052;font-size:12px;font-weight:bold;">EMAIL DE TESTE</p>
          <h1 style="margin:0 0 16px;color:#292524;font-size:30px;line-height:1.25;font-weight:600;">Um toque de elegância na sua caixa de entrada.</h1>
          <p style="margin:0 0 24px;color:#57534e;font-size:16px;line-height:1.7;">Olá! Este email confirma que a integração de envio do Portfólio Jaqueline Ngulo está funcionando corretamente.</p>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 28px;border-left:3px solid #a85567;">
            <tr>
              <td style="padding:12px 16px;color:#57534e;font-size:14px;line-height:1.6;">Mensagem de teste enviada com sucesso.</td>
            </tr>
          </table>
          <p style="margin:0;color:#57534e;font-size:15px;line-height:1.7;">Obrigada,<br><strong style="color:#292524;">Equipe Jaqueline Ngulo</strong></p>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 40px;background-color:#faf9f7;color:#78716c;font-size:12px;line-height:1.6;">Esta é uma mensagem de demonstração do Portfólio Jaqueline Ngulo.</td>
      </tr>
    </table>
  </body>
</html>`;
//# sourceMappingURL=test-email.template.js.map