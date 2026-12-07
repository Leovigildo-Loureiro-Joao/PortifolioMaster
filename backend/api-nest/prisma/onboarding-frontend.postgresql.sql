-- Onboarding content currently shown by the frontend.
-- Run after applying the API Prisma migrations that create OnboardingTour
-- and OnboardingStep.
--
-- Includes the six-step Dashboard driver tour and all 16 topics currently
-- exposed by src/admin/tutorial/content.tsx. The podcast topic is intentionally
-- excluded because TOPICS filters it out until a podcast resource is registered.
-- Tutorial topic steps are stored as OnboardingStep rows; config contains the
-- original tutorial steps, tips, group, route, and access metadata.
--
-- This seed does not create OnboardingProgress. The current frontend stores
-- tutorial completion in localStorage and does not read these tables yet.

BEGIN;

-- Interactive tour shown on the Dashboard.
INSERT INTO "OnboardingTour" (
  "id",
  "key",
  "version",
  "title",
  "description",
  "isActive"
)
VALUES (
  gen_random_uuid(),
  'dashboard',
  'v1',
  'Conhecer o painel',
  'Introdução às principais áreas do painel de administração.',
  TRUE
)
ON CONFLICT DO NOTHING;


INSERT INTO "OnboardingStep" (
  "id",
  "tourId",
  "key",
  "order",
  "target",
  "title",
  "description",
  "side"
)
VALUES
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-welcome',
    1,
    'dashboard-welcome',
    'Bem-vindo ao painel',
    'Este é o ponto de partida para gerir o conteúdo do seu site.',
    'bottom'
  ),
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-import',
    2,
    'dashboard-import',
    'Importe o conteúdo existente',
    'Se as secções estiverem vazias, pode copiar para aqui o conteúdo que já aparece no site.',
    'bottom'
  ),
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-resources',
    3,
    'dashboard-resources',
    'Aceda às secções',
    'Os cartões mostram a quantidade de registos e abrem cada área para edição.',
    'bottom'
  ),
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-activity',
    4,
    'dashboard-activity',
    'Acompanhe a atividade',
    'Aqui encontra os conteúdos alterados recentemente e pode abri-los diretamente.',
    'top'
  ),
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-actions',
    5,
    'dashboard-actions',
    'Comece pelas ações rápidas',
    'Use estes atalhos para editar o perfil, adicionar notícias, artigos, eventos ou marcos do percurso.',
    'left'
  ),
  (
    gen_random_uuid(),
    (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'dashboard' AND "version" = 'v1'),
    'dashboard-site',
    6,
    'dashboard-site',
    'Veja o resultado no site',
    'Abra o site numa nova aba para conferir as alterações publicadas.',
    'bottom'
  )
ON CONFLICT DO NOTHING;

-- Full tutorial and Help content. Each row represents one topic; config.steps
-- preserves all numbered instructions and optional tips shown by the frontend.
INSERT INTO "OnboardingTour" (
  "id",
  "key",
  "version",
  "title",
  "description",
  "isActive"
)
VALUES (
  gen_random_uuid(),
  'admin-tutorial',
  'v1',
  'Tutorial do painel',
  'Guias passo a passo para cada funcionalidade do painel.',
  TRUE
)
ON CONFLICT DO NOTHING;


INSERT INTO "OnboardingStep" (
  "id",
  "tourId",
  "key",
  "order",
  "target",
  "title",
  "description",
  "config"
)
VALUES
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'primeiros-passos', 1, 'primeiros-passos',
    'Primeiros passos',
    'Entrar no painel, importar o conteúdo e conhecer o menu.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Começar', 'route', '/admin',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Inicie sessão', 'text', 'Abra /admin, escreva o seu e-mail e a palavra-passe e clique em «Entrar no painel». Se tiver associado a conta Google, pode usar «Entrar com Google».', 'tip', 'Contas novas só entram depois de confirmar o e-mail (link enviado no convite).'),
        json_build_object('title', 'Importe o conteúdo atual (só na primeira vez)', 'text', 'No Painel, se aparecer o cartão «Primeiros passos», clique em «Importar agora». O perfil, o percurso, as competências e a imprensa que o site já mostra passam para a base de dados, prontos a editar.'),
        json_build_object('title', 'Use o menu lateral', 'text', 'À esquerda estão todas as áreas: Perfil, conteúdos (Percurso, Competências, Agenda, Imprensa, Artigos…), Redes & contacto e Conta & equipa. O número ao lado de cada item é a quantidade de registos.'),
        json_build_object('title', 'Veja o resultado no site', 'text', 'Clique em «Ver site» (no topo do Painel ou no fundo do menu). As alterações aparecem no site assim que guarda; se o site já estiver aberto noutro separador, basta voltar a ele.'),
        json_build_object('title', 'Peça ajuda em qualquer página', 'text', 'O botão «?» no canto inferior esquerdo abre as instruções da página onde está. Este tutorial completo está em «Tutorial», no menu.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'painel', 2, 'painel',
    'Painel inicial',
    'Contadores, atividade recente e ações rápidas.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Começar', 'route', '/admin',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Consulte os contadores', 'text', 'Cada cartão mostra quantos registos existem numa área. Clique num cartão para abrir essa página.'),
        json_build_object('title', 'Acompanhe a atividade recente', 'text', 'A lista «Atividade recente» mostra os últimos registos alterados e quando. Clique num deles para ir à página correspondente.'),
        json_build_object('title', 'Use as ações rápidas', 'text', 'Atalhos para as tarefas mais comuns: editar o perfil, adicionar uma notícia, escrever um artigo, criar um evento…')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'perfil', 3, 'perfil',
    'Editar o perfil',
    'Textos do topo do site, biografia, citação e localização.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/perfil',
      'adminOnly', TRUE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Perfil» no menu', 'text', 'Se ainda não existir perfil, o formulário vem preenchido com os textos atuais do site — reveja e clique em «Criar perfil».'),
        json_build_object('title', 'Edite o destaque inicial', 'text', '«Etiqueta» é o texto pequeno acima do nome; «Frase de apresentação» e «Texto de introdução» aparecem ao lado da foto no topo do site.'),
        json_build_object('title', 'Escreva a biografia', 'text', 'Em «Sobre», escreva a biografia. Deixe uma linha em branco entre parágrafos para os separar no site. Preencha também a localização e os anos de experiência.'),
        json_build_object('title', 'Acompanhe a pré-visualização', 'text', 'À direita vê, em tempo real, como o topo do site, a secção «Sobre» e a citação vão ficar.'),
        json_build_object('title', 'Guarde', 'text', 'Clique em «Guardar alterações» (ou Ctrl + S). «Descartar» volta ao que estava guardado.', 'tip', 'O botão de guardar só fica ativo quando há alterações por guardar.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'fotos-perfil', 4, 'fotos-perfil',
    'Foto principal e fotos do scroll',
    'Trocar a foto do topo do site e as fotos que acompanham o scroll.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Imagens', 'route', '/admin/perfil',
      'adminOnly', TRUE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Perfil» e desça até «Fotografias»', 'text', 'Aqui estão a foto principal (topo do site) e as fotos que acompanham o scroll em cada secção.'),
        json_build_object('title', 'Troque a foto principal', 'text', 'Arraste uma imagem para a área tracejada ou clique nela para escolher. Depois clique em «Guardar alterações» — a foto principal só é gravada com o resto do perfil.', 'tip', 'Prefira fotos verticais (3:4). Sem foto, o site usa a fotografia de estúdio.'),
        json_build_object('title', 'Personalize as fotos do scroll', 'text', 'Em cada cartão (Principal, Sobre, Percurso, Citações) carregue uma foto. Estas são guardadas logo, sem precisar de clicar em guardar. O selo passa de «Padrão» a «Personalizada».'),
        json_build_object('title', 'Ajuste o enquadramento', 'text', 'Em «Enquadramento» escolha que parte da foto fica visível: Topo, Rosto (recomendado), Centro ou Parte de baixo.'),
        json_build_object('title', 'Volte à foto padrão', 'text', 'Clique em «Padrão» no cartão para remover a foto personalizada; o site volta a usar a foto original dessa secção.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'percurso', 5, 'percurso',
    'Percurso (linha do tempo)',
    'Adicionar e editar os marcos da trajetória.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/percurso',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Percurso» e clique em «Adicionar marco»', 'text', 'Abre-se um painel lateral com o formulário.'),
        json_build_object('title', 'Preencha o marco', 'text', '«Título / cargo» é obrigatório. «Período» é texto livre (ex.: «Setembro 2025» ou «2020 – 2024»). Junte a organização e uma descrição curta.'),
        json_build_object('title', 'Guarde', 'text', 'Clique em «Criar» (ou Ctrl + S). O marco aparece no fim da linha do tempo do site.', 'tip', 'A ordem é cronológica pela data de criação: crie os marcos do mais antigo para o mais recente.'),
        json_build_object('title', 'Edite ou remova', 'text', 'Clique num marco (ou no lápis) para editar. O caixote do lixo remove — só administradores o veem, e há sempre confirmação.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'competencias', 6, 'competencias',
    'Competências',
    'Gerir as competências da secção «Sobre».',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/competencias',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Competências» e clique em «Adicionar competência»', 'text', 'Escreva o nome (ex.: «Liderança e advocacy»).'),
        json_build_object('title', 'Indique a percentagem (opcional)', 'text', 'Um número de 0 a 100. No site aparece dentro do botão da competência, ex.: «Liderança 92%». Deixe vazio para mostrar só o nome.'),
        json_build_object('title', 'Guarde e confira na secção «Sobre»', 'text', 'As competências aparecem pela ordem em que foram criadas.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'agenda', 7, 'agenda',
    'Agenda de eventos',
    'Palestras, workshops e participações futuras e passadas.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/agenda',
      'adminOnly', TRUE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Agenda» e clique em «Adicionar evento»', 'text', 'Só administradores podem criar ou alterar eventos; os outros perfis veem a lista.'),
        json_build_object('title', 'Preencha os dados obrigatórios', 'text', 'Nome do evento, data e hora, tipo (Palestra, Workshop… ou escreva outro), local, estado (Confirmado, Por confirmar, Realizado…), link de inscrição/informação (começado por https://) e descrição.'),
        json_build_object('title', 'Junte uma imagem (opcional)', 'text', 'Arraste o cartaz ou uma foto do evento para «Imagem do evento».'),
        json_build_object('title', 'Guarde', 'text', 'No site, eventos com data a partir de hoje aparecem em «Próximos encontros»; os passados passam para «Eventos anteriores» automaticamente.', 'tip', 'Quando o evento acontecer, mude o estado para «Realizado».')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'imprensa', 8, 'imprensa',
    'Imprensa (notícias)',
    'Artigos e reconhecimentos publicados nos media.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/imprensa',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Imprensa» e clique em «Adicionar notícia»', 'text', 'Cada notícia vira um cartão na secção «Conquistas & reconhecimentos».'),
        json_build_object('title', 'Preencha título, meio e data', 'text', 'Escreva o título como saiu na imprensa, o meio de comunicação (ex.: «Forbes África Lusófona») e a data de publicação.'),
        json_build_object('title', 'Cole o link e carregue a capa', 'text', 'O link leva o visitante ao artigo original. A capa é a imagem do cartão; sem capa aparece um cartão com o nome do meio.'),
        json_build_object('title', 'Guarde', 'text', 'As notícias aparecem da mais recente para a mais antiga.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'categorias', 9, 'categorias',
    'Categorias dos artigos',
    'Organizar os artigos por tema.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/categorias',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Categorias» e clique em «Adicionar categoria»', 'text', 'Escreva o nome (ex.: «Carreira»). O slug é gerado automaticamente.'),
        json_build_object('title', 'Use-a nos artigos', 'text', 'Ao criar um artigo, escolha a categoria na lista. Ela aparece como etiqueta no cartão do artigo.', 'tip', 'Crie as categorias antes dos artigos.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'artigos', 10, 'artigos',
    'Artigos',
    'Escrever textos próprios, com página de leitura.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/artigos',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Artigos» e clique em «Adicionar artigo»', 'text', 'Escreva o título — o «Slug (URL)» é gerado sozinho. Pode editá-lo ou clicar em «Gerar do título».'),
        json_build_object('title', 'Escolha a categoria e a data', 'text', 'A data de publicação é opcional. Uma data futura deixa o artigo agendado: só aparece no site a partir desse dia.'),
        json_build_object('title', 'Escreva o resumo e o conteúdo', 'text', 'O resumo aparece nos cartões. No conteúdo, deixe uma linha em branco entre parágrafos.'),
        json_build_object('title', 'Junte a capa e guarde', 'text', 'O artigo aparece na secção «Artigos» e tem página própria (botão de link no cartão abre-a).')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'redes', 11, 'redes',
    'Redes & contacto',
    'Botões de contacto no fim do site.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Conteúdos', 'route', '/admin/redes',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Abra «Redes & contacto» e clique em «Adicionar rede»', 'text', 'Escolha a plataforma na lista (LinkedIn, Instagram, Website…) ou escreva outra.'),
        json_build_object('title', 'Cole o link do perfil', 'text', 'Ex.: https://www.linkedin.com/in/… Cada plataforma só pode existir uma vez.'),
        json_build_object('title', 'Para o botão «Contactar», use «E-mail»', 'text', 'Escolha a plataforma «E-mail» e escreva só o endereço — o painel acrescenta o «mailto:» por si.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'imagens', 12, 'imagens',
    'Carregar imagens',
    'Como funcionam os uploads de capas e fotos.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Imagens', 'route', NULL,
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Arraste ou clique', 'text', 'Em qualquer campo de imagem, arraste o ficheiro para a área tracejada ou clique nela para o escolher.'),
        json_build_object('title', 'Respeite o formato', 'text', 'Aceita JPEG, PNG, WEBP e GIF até 5 MB. Imagens AVIF ou maiores são recusadas — converta-as primeiro.'),
        json_build_object('title', 'Substitua ou remova', 'text', 'Passe o rato por cima da imagem: «Substituir» troca-a, «Remover» limpa o campo. Depois guarde o formulário.'),
        json_build_object('title', 'Ou cole um link', 'text', 'Por baixo da área há um campo para colar o URL de uma imagem que já esteja online.', 'tip', 'Em produção as imagens ficam guardadas no Cloudinary.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'equipa', 13, 'equipa',
    'Conta & equipa',
    'Convidar pessoas, funções e palavras-passe.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Acesso', 'route', '/admin/conta',
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Veja a sua conta', 'text', 'Em «Conta & equipa» estão o seu nome, e-mail e função.'),
        json_build_object('title', 'Convide alguém (administradores)', 'text', 'Em «Adicionar utilizador», preencha nome, e-mail, palavra-passe (mínimo 12 caracteres) e função. Clique em «Criar e enviar convite».', 'tip', 'A API permite uma conta por função (Administrador, Editor, Utilizador): só aparecem as funções livres.'),
        json_build_object('title', 'A pessoa confirma o e-mail', 'text', 'Ela recebe um link (válido 30 minutos). Até confirmar, aparece na lista como «Por confirmar». Se o link expirar, clique em «Reenviar».'),
        json_build_object('title', 'Defina a palavra-passe de outra pessoa', 'text', 'Na lista da equipa, «Palavra-passe» permite definir uma nova (mínimo 12 caracteres). Para a sua própria use «Esqueci-me da palavra-passe» no login.'),
        json_build_object('title', 'Associe a conta Google (opcional)', 'text', 'Em «Entrar com Google», escolha a conta Google com o mesmo e-mail. Depois pode entrar sem palavra-passe.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'permissoes', 14, 'permissoes',
    'Funções e permissões',
    'O que cada perfil pode fazer.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Acesso', 'route', NULL,
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'Administrador', 'text', 'Faz tudo: edita o perfil e as fotos, gere a agenda e a equipa, cria, edita e remove qualquer conteúdo.'),
        json_build_object('title', 'Editor e Utilizador', 'text', 'Criam e editam conteúdos (percurso, competências, imprensa, artigos…), mas não removem registos, não alteram o perfil nem a agenda e não gerem a equipa.'),
        json_build_object('title', 'Conta ativa', 'text', 'Qualquer função só funciona depois de confirmar o e-mail.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'palavra-passe', 15, 'palavra-passe',
    'Recuperar a palavra-passe',
    'Redefinir o acesso com um código enviado por e-mail.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Acesso', 'route', NULL,
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', 'No login, clique em «Esqueci-me da palavra-passe»', 'text', 'Escreva o e-mail da conta e clique em «Enviar código».'),
        json_build_object('title', 'Abra o e-mail', 'text', 'Receberá um código de 8 dígitos, válido durante 10 minutos.', 'tip', 'Por agora, a recuperação por código só está disponível para administradores.'),
        json_build_object('title', 'Defina a nova palavra-passe', 'text', 'Escreva o código e a nova palavra-passe (mínimo 12 caracteres, duas vezes) e clique em «Redefinir palavra-passe». Depois entre normalmente.')
      )
    )
  ),
  (
    gen_random_uuid(), (SELECT "id" FROM "OnboardingTour" WHERE "key" = 'admin-tutorial' AND "version" = 'v1'), 'problemas', 16, 'problemas',
    'Problemas comuns',
    'O que fazer quando algo não corre como esperado.',
    json_build_object(
      'kind', 'help-topic', 'group', 'Ajuda', 'route', NULL,
      'adminOnly', FALSE,
      'steps', json_build_array(
        json_build_object('title', '«Sessão expirada»', 'text', 'A sessão renova-se sozinha, mas se ficar muito tempo inativo pode ter de entrar outra vez.'),
        json_build_object('title', '«A sua conta ainda não está ativa»', 'text', 'Confirme o e-mail pelo link recebido. Se expirou, peça a um administrador para o reenviar.'),
        json_build_object('title', '«Esta ação é reservada a administradores»', 'text', 'A sua função não permite essa ação (ex.: remover registos ou alterar a agenda). Peça a um administrador.'),
        json_build_object('title', 'A imagem não carrega', 'text', 'Confirme o formato (JPEG, PNG, WEBP ou GIF) e o tamanho (até 5 MB). Se o erro for do Cloudinary, avise quem gere a API.'),
        json_build_object('title', 'Não vejo a alteração no site', 'text', 'Volte ao separador do site (ele atualiza sozinho) ou recarregue a página. Artigos e episódios com data futura só aparecem nessa data.'),
        json_build_object('title', '«Não foi possível ligar à API»', 'text', 'O servidor pode estar a arrancar (no plano gratuito demora até um minuto) — aguarde e tente de novo.')
      )
    )
  )
ON CONFLICT DO NOTHING;

COMMIT;

