# Dra. Natália Mondini — Prisma Endócrino

Site institucional da Dra. Natália Mondini, médica endocrinologista em Boituva – SP.
Construído com Next.js (App Router), React, TypeScript, Tailwind CSS e Framer Motion.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

```bash
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # checagem de lint
```

## Conteúdo editável

Praticamente todo o conteúdo textual do site está centralizado em
**`lib/site-data.ts`**. Não é necessário mexer nos componentes para atualizar
textos, telefone, endereço, links de redes sociais, avaliações do Google,
áreas de atuação ou perguntas frequentes.

### Pendências antes da publicação (marcadas como `[A CONFIRMAR]` no código)

- `doctor.crm`, `doctor.rqe`, `doctor.formacao`, `doctor.residencia`
- `doctor.fullNameLegal` — confirmar com a médica o nome completo público
- `contact.instagramUrl`, `contact.facebookUrl`, `contact.currentSiteUrl`
- `contact.googleReviewsUrl`
- `hoursConfirmed` / `confirmedHours` — grade completa de horários. Enquanto
  `false`, o site exibe apenas a mensagem genérica de agendamento por WhatsApp.
- `googleRatingConfirmed` — só exibir a nota/quantidade de avaliações do
  Google após confirmação explícita.
- `areaGroups[].confirmed` — cada grupo de áreas da Endocrinologia só deve
  ser marcado como confirmado após validação direta da Dra. Natália. Grupos
  não confirmados aparecem no site com a etiqueta "Em validação".
- `articles[].summary` — textos dos conteúdos educativos devem ser escritos
  ou revisados pela médica antes da publicação.

### Fotografias

O espaço da fotografia da médica (`components/ui/PortraitPlaceholder.tsx`)
está reservado com uma composição geométrica abstrata até que fotografias
reais sejam fornecidas. Para usar uma fotografia real, adicione o arquivo em
`public/images/` e passe o caminho via prop `imageSrc` nos componentes que
usam `<PortraitPlaceholder />` (`PrismaHero.tsx` e `AboutDoctor.tsx`).

## Estrutura

- `app/` — rotas (página inicial, políticas, sitemap, robots, OG image)
- `components/sections/` — uma seção do site por arquivo
- `components/layout/` — menu, rodapé, barra mobile
- `components/ui/` — primitivos reutilizáveis (revelação com scroll, prisma, cópia)
- `lib/site-data.ts` — todo o conteúdo editável
