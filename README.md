# Edublog — Aplicativo Mobile

Aplicativo mobile e web desenvolvido em React Native com Expo para consulta e
gerenciamento de publicações educacionais. Desenvolvido como parte do Tech
Challenge — Fase 3 da pós-graduação em Arquitetura de Software.

O app consome a API do Edublog para disponibilizar artigos ao público e uma
área autenticada para docentes administrarem publicações, professores e alunos.

---

## Link para o repositório

https://github.com/LSalmada/edublog-api

## Funcionalidades

### Usuários públicos

- Visualizar a lista de posts publicados
- Buscar posts por palavras-chave
- Ler o conteúdo completo dos artigos em Markdown
- Atualizar a lista de publicações

### Usuários autenticados

- Login de docentes
- Criar, editar e excluir postagens
- Publicar posts ou salvá-los como rascunho
- Gerenciar o cadastro de professores
- Gerenciar o cadastro de alunos
- Encerrar a sessão

### Credenciais de acesso para testes

**Email:** `teacher@edublog.dev`

**Senha:** `teacher123`

---

## 📱 Screenshots

<table align="center">
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/6bd54e3e-09da-4b59-af84-e880c6c02472" width="280" alt="Home"/>
      <br />
      <strong>Home</strong>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/6f6c4a18-1a6d-486b-9ca5-db8f66ffd2e5" width="280" alt="Post Details"/>
      <br />
      <strong>Gerenciamento de posts</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/3a0f3811-00e4-4ed5-97fe-db99a6f06bfe" width="280" alt="Profile"/>
      <br />
      <strong>Gerenciamento de professores</strong>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/23e529cd-402a-4ecd-a86c-fb292aac7590" width="280" alt="Create Post"/>
      <br />
      <strong>Gerenciamento de alunos</strong>
    </td>
  </tr>
</table>


## Tecnologias utilizadas

- React Native + TypeScript
- Expo SDK 57
- React 19
- React Navigation (Native Stack)
- React Native Web
- Context API para autenticação
- API REST com autenticação JWT
- Markdown renderizado nativamente

---

## Arquitetura da aplicação

O aplicativo utiliza React Native e Expo para disponibilizar a mesma base de
código em Android, iOS e web. A navegação é feita por pilha, e a comunicação
com o back-end fica centralizada na camada de serviços.

Fluxo:

```txt
Telas React Native
       ↓
Hooks e Context API
       ↓
Services/API
       ↓
REST API
```

Estrutura principal:

```txt
src/
├── auth/
├── components/
│   └── posts/
├── constants/
├── hooks/
├── navigation/
├── pages/
│   └── home/
├── services/
└── types/
```

---

## Instalação

### Pré-requisitos

- Node.js 22.13 ou superior
- npm
- Expo Go no dispositivo móvel, ou um emulador Android/iOS

Clone o projeto:

```bash
git clone https://github.com/LSalmada/edublog-app.git
cd edublog-app
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Com o Expo em execução, escolha uma das opções exibidas no terminal para abrir
o app no Expo Go, em um emulador ou no navegador.

### Execução por plataforma

```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

---

## Configuração da API

Por padrão, o aplicativo utiliza a API hospedada em:

```txt
https://edublog-api.fly.dev
```

A URL está definida em `src/services/api.ts`. Para apontar o app para outra
instância do back-end, altere a constante `API_URL` nesse arquivo.

---

## Telas e navegação

| Tela                   | Acesso  | Descrição                           |
| ---------------------- | ------- | ----------------------------------- |
| Início                 | Público | Lista e busca de posts              |
| Detalhes do post       | Público | Leitura do artigo completo          |
| Login                  | Público | Autenticação de docentes            |
| Gerenciamento de posts | Privado | Criação, edição e exclusão de posts |
| Editor de post         | Privado | Formulário de criação e edição      |
| Professores            | Privado | Gerenciamento de docentes           |
| Editor de professor    | Privado | Cadastro e edição de docentes       |
| Alunos                 | Privado | Gerenciamento de estudantes         |
| Editor de aluno        | Privado | Cadastro e edição de estudantes     |

---

## Integração com API

Principais endpoints utilizados:

- `POST /auth/login`
- `GET /posts`
- `GET /posts/:id`
- `GET /posts/search?query=:termo`
- `GET /admin/posts`
- `POST /posts`
- `PUT /posts/:id`
- `DELETE /posts/:id`
- `GET /teachers`
- `POST /teachers`
- `PUT /teachers/:id`
- `DELETE /teachers/:id`
- `GET /students`
- `POST /students`
- `PUT /students/:id`
- `DELETE /students/:id`

As operações administrativas enviam o token JWT no cabeçalho
`Authorization: Bearer <token>`.

---

## Guia de uso

### Visitante

1. Abra a tela inicial.
2. Busque artigos por título, autor ou palavra-chave.
3. Selecione uma publicação para ler o conteúdo completo.

### Docente

1. Acesse **Login** e informe as credenciais de professor.
2. Abra **Gerenciar posts** para criar, editar, publicar ou excluir posts.
3. Use as opções **Professores** e **Alunos** para manter os cadastros de usuários.
4. Selecione **Sair** ao terminar.

---

## Qualidade de código

Execute a verificação de lint antes de enviar alterações:

```bash
npm run lint
```

---

## Relato de experiências e desafios

Durante o desenvolvimento, alguns dos principais desafios foram:

- Adaptar a experiência de leitura e administração para telas mobile e web
- Implementar autenticação de docentes com JWT
- Integrar React Native com a API REST existente
- Organizar as responsabilidades entre telas, hooks, serviços e contexto
- Renderizar conteúdo Markdown de forma legível em diferentes plataformas
- Manter o gerenciamento de posts, docentes e alunos em uma interface responsiva

---

## Licença

Projeto acadêmico para fins educacionais.
