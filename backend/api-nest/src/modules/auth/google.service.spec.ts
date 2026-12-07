import {
  buildConfirmationEmailMimeMessage,
  buildPasswordResetMimeMessage,
  buildTestEmailMimeMessage,
} from './google.service';

describe('buildTestEmailMimeMessage', () => {
  it('creates a multipart email with plain-text and styled HTML versions', () => {
    const message = buildTestEmailMimeMessage('test@example.com');

    expect(message).toContain('To: test@example.com');
    expect(message).toContain('Content-Type: multipart/alternative;');
    expect(message).toContain('Content-Type: text/plain; charset="UTF-8"');
    expect(message).toContain('Content-Type: text/html; charset="UTF-8"');
    expect(message).toContain('A integração de envio de emails está funcionando corretamente.');
    expect(message).toContain('Um toque de elegância na sua caixa de entrada.');
    expect(message).toContain('background-color:#f5f3f0');
    expect(message).toMatch(/--portfolio-jaqueline-32219--\r\n$/);
  });

});

describe('buildConfirmationEmailMimeMessage', () => {
  it('includes the personalized confirmation button and fallback URL', () => {
    const message = buildConfirmationEmailMimeMessage(
      'test@example.com',
      'https://portfolio.example/confirmar-email#token=selector.secret',
      'Jaqueline',
    );

    expect(message).toContain('To: test@example.com');
    expect(message).toContain('Content-Type: multipart/alternative;');
    expect(message).toContain('href="https://portfolio.example/confirmar-email#token=selector.secret"');
    expect(message).toContain('Confirmar meu email');
    expect(message).toContain('Olá, Jaqueline!');
  });
});

describe('buildPasswordResetMimeMessage', () => {
  it('sends the one-time code in plain-text and HTML email formats', () => {
    const message = buildPasswordResetMimeMessage(
      'admin@example.com',
      '12345678',
      'Jaqueline',
    );

    expect(message).toContain('To: admin@example.com');
    expect(message).toContain('Subject: Código para redefinir sua senha');
    expect(message).toContain('Content-Type: text/plain; charset="UTF-8"');
    expect(message).toContain('Content-Type: text/html; charset="UTF-8"');
    expect(message).toContain('12345678');
    expect(message).toContain('Olá, Jaqueline!');
    expect(message).toContain('expira em 10 minutos');
  });
});
