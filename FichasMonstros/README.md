# Fichas de Monstros

Aplicativo para criar e organizar **fichas de monstros de RPG** (no modelo do bloco de estatísticas do D&D 5e), com **app Android** e **site** no mesmo projeto.

Feito em React Native + Expo + TypeScript (Expo Router) como atividade avaliativa de Programação Mobile da Fatec. Sucessor do TrilhaRun.

## Funcionalidades

**Conta**
- Cadastro e login na API do professor. A sessão usa cookie.
- Cada usuário só vê as próprias fichas.

**Fichas (no app e no site)**
- Criar, editar, buscar e excluir fichas.
- Identidade: nome, tipo, tamanho, tendência e imagem.
- Combate: Classe de Armadura, Pontos de Vida, dados de vida, deslocamento e nível de desafio. O bônus de proficiência é calculado pelo nível de desafio.
- Atributos (FOR, DES, CON, INT, SAB, CAR), com o modificador mostrado ao lado.
- Proficiências e defesas: testes de resistência, perícias, vulnerabilidades, resistências e imunidades a dano, imunidades a condição, sentidos e idiomas.
- Descrição livre (história, aparência e táticas).
- Traços, ações, ações bônus, reações e ações lendárias.

**Só no app (celular)**
- Exportar a ficha em **PDF** ou **JSON** e compartilhar.
- Importar uma ficha em JSON.
- Ver e apagar os arquivos exportados.
- Agendar **lembretes** com notificação local.

## Requisitos da atividade

| Requisito | Onde está |
| --- | --- |
| App Mobile (Android) e Web no mesmo projeto | `src/app/(mobile)` e `src/app/(web)`, login/cadastro em `src/app/(auth)` |
| Login e cadastro na API do professor (cookie) | `src/integration/authIntegration.ts`, `src/context/AuthContext.tsx` |
| Verificação do cookie na web | tela `src/app/(web)/session.tsx` + `withCredentials` em `src/integration/apiClient.ts` |
| Web: criar, editar e excluir fichas | `src/app/(web)/fichas/`, `src/storage/monsterRepository.web.ts` |
| Recurso nativo: **diretório de arquivos** | `src/services/fileService.ts`, `src/services/pdfService.ts` |
| **SQLite** | `src/storage/db.ts`, `src/storage/monsterRepository.ts` |
| **Notificação** (local agendada) | `src/services/notificationService.ts`, tela `src/app/(mobile)/reminders.tsx` |

## Como executar

Pré-requisitos: Node.js 20 ou mais novo e, para o celular, o app **Expo Go** ou um emulador Android.

```
npm install
npx expo start -c
```

No terminal do Expo:
- `a` abre no emulador Android;
- `w` abre o site em `http://localhost:8081`;
- o QR Code abre no Expo Go.

> O site precisa rodar na porta **8081**: é a origem que a API do professor libera (CORS).

### Verificações

```
npm run typecheck               # erros de tipo em todo o projeto
npx tsx scripts/checkUtils.ts   # testes das funções puras (modificador, proficiência, nomes de arquivo...)
```

## Como funciona

### Login e sessão

1. A tela de login chama `signIn` no `AuthContext`.
2. `authIntegration.authenticate` faz `POST /fatec/login/v1/auth`. A API responde 200 e envia o cookie `access_token`, que expira em 2 minutos.
3. O username é salvo no `AsyncStorage` e vira o **owner** (dono) das fichas.
4. Ao reabrir o app, a sessão volta pelo username salvo. O cookie não é conferido de novo no servidor.

No cadastro, a API responde **403 sem mensagem** quando o usuário já existe ou os dados são inválidos. No login, responde o mesmo para senha errada. O app troca isso por uma mensagem legível (`getApiErrorMessage` em `apiClient.ts`).

### Onde as fichas ficam salvas

O mesmo import (`@/storage/monsterRepository`) leva a um arquivo diferente em cada plataforma, porque o Metro escolhe `.web.ts` no navegador:

| Plataforma | Arquivo | Armazenamento |
| --- | --- | --- |
| Android | `monsterRepository.ts` | SQLite: tabelas `monsters` e `monster_actions` |
| Web | `monsterRepository.web.ts` | `localStorage` do navegador |

As fichas do app e do site **não são sincronizadas**: cada uma fica no aparelho ou navegador onde foi criada.

No SQLite, os campos de texto extras (sentidos, idiomas, resistências...) ficam juntos em JSON na coluna `details`. Bancos antigos ganham essa coluna por uma migração controlada pelo `PRAGMA user_version` (`db.ts`), então as fichas existentes não se perdem.

### Telas compartilhadas

O formulário (`MonsterFormFields`) e a ficha exibida (`MonsterSheet`) são os mesmos componentes no app e no site. Só muda a "moldura" de cada plataforma:
- no app: rolagem com teclado, exportação e compartilhamento;
- no site: largura máxima e confirmação de exclusão do navegador.

## Estrutura

```
src/
├── app/                rotas (Expo Router: cada arquivo é uma tela)
│   ├── (auth)/         login e cadastro (+ versões .web.tsx)
│   ├── (mobile)/       monsters, monster-form, monster-details, files, reminders
│   └── (web)/          fichas/ (lista, editar, [id]) e session (cookie)
├── components/         MonsterFormFields, MonsterSheet, MonsterCard, AbilityScoreBlock, WebNav, forms, bestiary/, alert/
├── constants/          colors, monsterOptions (tamanhos, atributos, tipos de ação, ficha vazia)
├── context/            AuthContext (sessão = username = owner das fichas)
├── hooks/              use* das telas (estado e ciclo de vida, sem regra de negócio)
├── integration/        apiClient (axios), authIntegration (rotas da API)
├── services/           fileService, pdfService, notificationService
├── storage/            db, monsterRepository (+ .web)
├── types/              Monster, MonsterAction
└── utils/              abilityModifier, fileNames, monsterHtml, monsterDetails (funções puras)
```

**Regra de camadas:** telas → hooks/context → integration/services/storage. A regra de negócio fica em `utils`, `services` e `storage`, nunca nos hooks.

## Pontos de atenção

- **API no Render (plano gratuito):** a 1ª requisição pode levar cerca de 1 minuto enquanto o servidor "acorda". O timeout do axios é de 60 s.
- **Cookie na web:** o cookie vem com `SameSite=Lax` e o site roda em `localhost`, que é um domínio diferente do da API. Por isso o navegador pode não guardar o cookie. O login funciona mesmo assim, porque o app só confere a resposta 200. Para conferir: DevTools (F12) → Application → Cookies, ou a tela **Sessão** do site.
- **Espaço na web:** o `localStorage` tem cerca de 5 MB por site, e as imagens entram em base64. Com imagens grandes o salvamento pode falhar (o app mostra uma mensagem).
- **Notificação local:** quem agenda é o próprio app. Push remoto exigiria um development build + FCM.
- **PDF:** gerado com `expo-print` a partir de HTML (`utils/monsterHtml.ts`). A imagem entra em base64, porque o expo-print nem sempre carrega arquivos locais.
- **Import de JSON:** o arquivo é validado antes de salvar. Fichas exportadas em versões antigas, sem os campos novos, também são aceitas.
