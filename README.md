# Dr. Jônatas Giacomini — Eixos do Movimento

Site institucional do Dr. Jônatas Laurindo Giacomini, ortopedista e traumatologista com atuação especializada em quadril, na Clínica Santa Maria (Botucatu — SP).

Construído com Next.js (App Router), TypeScript, Tailwind CSS e Framer Motion.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de produção
npm run lint    # checagem de lint
```

## Onde editar o conteúdo

Todo o conteúdo textual do site (dados do médico, da clínica, links, mensagens de WhatsApp, FAQ, depoimentos etc.) está centralizado em **`src/content/site.ts`**. Não é necessário editar componentes para atualizar textos, telefones, links ou horários — basta alterar esse arquivo.

Cada seção da página vive em `src/components/` como um componente independente (`Hero`, `HipPortal`, `FAQ`, etc.), montados em `src/app/page.tsx`.

## ⚠️ Pendências antes de publicar

Vários campos em `src/content/site.ts` estão marcados com `[CONFIRMAR]` ou `[INSERIR ...]` porque não foram fornecidos ou confirmados. **O site não deve ir ao ar em produção sem que estes itens sejam revisados**, tanto por exigência de publicidade médica (CFM) quanto por precisão factual:

- `DOCTOR.crm`, `DOCTOR.rqe`, `DOCTOR.hipCredential`, `DOCTOR.education`, `DOCTOR.residency`, `DOCTOR.hipFellowship`, `DOCTOR.societies`
- `LINKS.doctoralia`, `LINKS.instagram`, `LINKS.googleReviews`
- `GOOGLE_RATING_NOTE` (nota/quantidade de avaliações do Google)
- Horários de atendimento (`CLINIC.hoursNote` usa o texto genérico recomendado até confirmação)
- Convênios ativos e regras de autorização/reembolso (`INSURANCE_MODALITIES`, `INSURANCE_NOTICE`)
- Estrutura e diferenciais da Clínica Santa Maria (`CLINIC_HIGHLIGHTS`) — usar fotografias reais quando disponíveis (ver `ClinicSantaMaria.tsx`)
- Procedimentos realizados no consultório/centro cirúrgico (`ProceduresOffice.tsx` está propositalmente genérico até confirmação)
- Depoimento de Maria Pereira **não foi publicado** por estar incompleto — só incluir após receber o texto completo e autorizado
- `metadataBase`/URL canônica em `src/app/layout.tsx`, `src/app/sitemap.ts` e `src/app/robots.ts` (`drjonatasgiacomini.com.br` é um domínio placeholder)

Nenhum CRM, RQE, formação, convênio, procedimento ou depoimento foi inventado — os campos pendentes foram deixados explícitos para revisão humana.

## Fotografias

O site foi estruturado para receber fotografias reais (médico, consultório, fachada, recepção) nos componentes `Hero`, `AboutDoctor` e `ClinicSantaMaria`, atualmente ocupados por composições geométricas placeholder (`HipMotif`) e cartões de destaque sem imagem. Substitua por `next/image` apontando para arquivos otimizados (WebP/AVIF) em `public/`.
