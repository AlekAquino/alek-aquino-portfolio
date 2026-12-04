# Alek Aquino — Soluções Digitais

Site oficial: https://alekaquinosolucoesdigitais.com/

HTML, CSS e JavaScript nativos, sem build obrigatório. A raiz da branch `main`
é publicada pelo GitHub Pages no domínio já configurado em `CNAME`.
Preservar `CNAME` e `.nojekyll`. Fazer alterações em uma branch, revisar o diff
e integrar à `main`; conferir o job `pages-build-deployment` e o domínio público.

## Organização

- `index.html`: apresentação e seleção de trabalhos.
- `portfolio/`, `projetos/`: acervo filtrável e páginas de cada projeto.
- `servicos/`, `sobre/`, `contato/`, `privacidade/`: páginas institucionais.
- `assets/css/components-glass.css`: materiais e componentes compartilhados.
- `assets/css/hero.css`, `assets/js/hero-video.js`: abertura e vídeo decorativo.
- `assets/js/site.js`, `glass.js`: navegação, filtros, galeria e interações.
- `favicon.ico`, ícones PNG e `site.webmanifest`: identidade no navegador.
- `robots.txt`, `sitemap.xml`: rastreamento permitido; não comprovam indexação.

Para visualizar, executar `python -m http.server 8780 --bind 127.0.0.1` nesta pasta
e abrir http://127.0.0.1:8780/. Evitar abrir HTML por file://, pois os caminhos
são relativos à raiz do domínio e há um módulo JavaScript local.

Hair Tempple, NAZA Móveis e OriOhm têm links para seus sites publicados. Os estudos
de interface preservados continuam identificados como demonstrações. A galeria em `/portfolio/modelos/` apresenta os 21 modelos odontológicos. Os exemplos em
`/exemplos/odontologia/` abrem em nova guia. A escolha segue pelo WhatsApp, sem
compra ou download. As demonstrações preservam noindex e dados fictícios.

Não há Analytics, Ads, pixel, backend de formulário ou envio automático. O contato
prepara uma mensagem para revisão no WhatsApp. Não incluir credenciais no site.
GitHub Pages mantém HTTPS; os HTML incluem CSP por meta. Headers adicionais
dependem do provedor e não são configurados por arquivos `_headers` neste host.

Vidro: biblioteca MIT local em `assets/vendor/liquid-glass/`, renderizador CSS.
Vídeos decorativos têm poster, pausa e alternativa com movimento reduzido.
Licença da biblioteca em sua pasta; não implica licença para reutilizar marcas,
fotografias ou peças dos clientes fora deste portfólio.

## Recuperação

Versão anterior à reformulação: commit `8fc889dad79e0b05164834233f56d9bfcbc86860`.
Restaurar por um novo commit de reversão após conferir o escopo, sem force push.

WhatsApp: https://wa.me/5548991155774 · Instagram: https://www.instagram.com/alek.aquino/

## Atualização do portfólio — 04/12/2026

A seleção de 18 grupos foi reunida em 13 páginas de projeto para evitar repetição
de marcas por formato. O portfólio contém essas páginas e quatro estudos anteriores,
com filtros, busca e galerias. Foram integradas 35 imagens e nove prévias com player mudo por padrão, preservando as faixas de áudio originais,
em WebP responsivo e vídeos WebM/MP4 com poster e carregamento sob demanda.

NAZA integra site, processo e anúncios pet; Hair Tempple reúne site, proposta de
extensões de marca, campanha, voucher e vídeo. REISATC reúne as assinaturas CAUÊ.
Os novos projetos são NAZA, Altaxx e Sorya; OriOhm aponta para /oriohm/.
As gravações de QA e variantes de motion rejeitadas saíram das apresentações.

Competências aplicadas: alek-desenvolvedor-web orientou preservação da base e
publicação no fluxo existente; arete-web-frontend-builder orientou HTML semântico,
responsividade e mídias; agkit-webapp-testing orientou verificação de navegação,
filtros, lightbox e reprodução. O site permanece HTML/CSS/JavaScript nativo.

## Áudio original — correção de 04/12/2026

Preservar o áudio original nos vídeos que o possuem. O atributo muted define apenas
o estado inicial do player; controles permitem ativar o som. São cinco vídeos com
áudio original e quatro originalmente sem faixa. MP4 conserva o bitstream AAC;
WebM usa Opus a partir da mesma faixa. Não aplicar -an indiscriminadamente.

## Ampliação revisada do acervo — 04/12/2026

O portfólio passou a 25 projetos, com oito novos casos: Portella Wizz, South Golden,
Secret PVT, Mobiliário em perspectiva, Identidades para odontologia, Montanha
Celestial, Personagens e figurino e Mascotes em movimento. NAZA e OriOhm mantêm
seus links diretos e ficam no início da listagem.

A ampliação acrescenta 57 imagens, nove versões de vídeo e duas animações. Quatro
artes tipográficas foram retiradas desta ampliação porque já apareciam no reel
Altaxx publicado. Variantes de trilha do Secret PVT ficam em um único player.
O conjunto integrado contém 92 imagens, 18 versões de vídeo e duas animações;
essas contagens não multiplicam projetos por formato ou resolução.

Todos os nove novos MP4 conservam os pacotes AAC originais, verificados por hash;
WebM preserva a mesma fonte em Opus. Os players começam mudos e permitem ativar o
som. Os quatro vídeos antigos sem áudio continuam respeitando a fonte original.
Animações só iniciam por ação do visitante e têm botão de pausa.

Estudos de marca, arte com geração assistida e protótipos estão identificados em
suas páginas. South Golden não é apresentado como loja operando; Secret PVT
credita a contribuição de edição sonora sobre animação fornecida. As interfaces
Montanha Celestial são propostas visuais estáticas. Fontes locais, decisões e
conversões ficam no índice de entrega fora do conteúdo público do site.
