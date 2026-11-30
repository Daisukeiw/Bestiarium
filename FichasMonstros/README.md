# Fichas de Monstros

Aplicativo para criar e organizar **fichas de monstros de RPG**, com **site** no mesmo projeto. React Native + Expo + TypeScript (Expo Router), atividade avaliativa de Programação Mobile da Fatec. Sucessor do TrilhaRun.

## Requisitos da atividade

| Requisito | Onde está |
| --- | --- |
| App Mobile (Android) e Web no mesmo projeto | `src/app/(mobile)` e `src/app/(web)`, login/cadastro em `src/app/(auth)` |
| Login e cadastro na API do professor (cookie) | `integration/authIntegration.ts`, `context/AuthContext.tsx` |
| Verificação do cookie na web | `src/app/(web)/session.tsx` + `withCredentials` em `integration/apiClient.ts` |
| Recurso nativo: **diretório de arquivos** | `services/fileService.ts`, `services/pdfService.ts` |
| **SQLite** | `storage/db.ts`, `storage/monsterRepository.ts` (fichas separadas por `owner`) |
| **Notificação** (local agendada) | `services/notificationService.ts`, tela `reminders.tsx` |

## Como executar

```
npm install
npx expo start -c     # a = emulador Android, w = site, QR Code = Expo Go
npm run typecheck
npx tsx scripts/checkUtils.ts   # checagem das funções puras
```

## Estrutura

```
src/
├── app/            rotas (Expo Router)
│   ├── (auth)/     login e cadastro (+ versões .web.tsx)
│   ├── (mobile)/   monsters, monster-form, monster-details, files, reminders
│   └── (web)/      session (cookie)
├── components/     MonsterCard, AbilityScoreBlock, WebNav, forms, bestiary/, alert/
├── constants/      colors, monsterOptions
├── context/        AuthContext (sessão = username = owner das fichas)
├── hooks/          use* customizados (estado/ciclo de vida das telas, sem regra de negócio)
├── integration/    apiClient, authIntegration
├── services/       fileService, pdfService, notificationService
├── storage/        db, monsterRepository
├── types/          Monster, MonsterAction
└── utils/          abilityModifier, fileNames, monsterHtml (funções puras)
```

Regra de camadas: telas → hooks/context → integration/services/storage. Regra de negócio fica em `utils`, `services` e `storage`, nunca em hook.

## Pontos de atenção

- As fichas ficam **no SQLite do aparelho**, filtradas pelo usuário logado; não há sincronização.
- A sessão é restaurada pelo username salvo (`AsyncStorage`), sem validar o cookie no servidor.
- Notificação **local**. Push remoto exige development build + FCM.
- O PDF é gerado com `expo-print` a partir de HTML (`utils/monsterHtml.ts`).
- A API de login fica no Render (plano gratuito): a 1ª requisição pode demorar cerca de 1 minuto.
