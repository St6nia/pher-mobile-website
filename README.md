# Pher Mobile Website

Site institucional da Pher Mobile, empresa de projetos de escritórios corporativos, do conceito à entrega das chaves. O site apresenta a empresa, o processo de trabalho e o portfólio de projetos, além de um formulário para solicitar contato.

**Demo:** [pher-mobile-website.vercel.app](https://pher-mobile-website.vercel.app)

## Funcionalidades

- Página inicial com apresentação da empresa e das etapas do processo (briefing, projeto, execução e entrega)
- Galeria de projetos com visualização ampliada e navegação entre as imagens
- Carrossel de projetos na página de contato, com rotação automática, controles manuais e pausa ao passar o mouse
- Formulário de contato com validação dos campos e envio por e-mail via Web3Forms
- Layout responsivo, animações com Framer Motion e metadados de SEO por página

## Páginas

| Rota        | Conteúdo                                    |
| ----------- | ------------------------------------------- |
| `/`         | Apresentação, processo e projetos em destaque |
| `/galeria`  | Galeria completa de projetos                |
| `/contato`  | Formulário de contato e carrossel de projetos |

## Tecnologias

- **Framework:** TanStack Start e TanStack Router (roteamento baseado em arquivos)
- **Frontend:** React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix UI)
- **Formulários:** React Hook Form e Zod
- **Animações e carrossel:** Framer Motion e Embla Carousel
- **Envio de formulário:** Web3Forms
- **Build e deploy:** Vite e Vercel

## Estrutura

```
src/
├── components/   # Hero, Processo, Projetos, Contato, carrossel e componentes de UI
├── routes/       # Rotas do site (index, galeria, contato)
├── lib/          # Dados dos projetos e utilitários
├── assets/       # Imagens dos projetos
└── styles.css    # Estilos globais e tokens de design
```

## Como executar

### Pré-requisitos

- Node.js 20 ou superior
- Chave de acesso do [Web3Forms](https://web3forms.com) (gratuita)

### Passo a passo

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/St6nia/pher-mobile-website.git
   cd pher-mobile-website
   npm install
   ```

2. Copie o arquivo de exemplo e preencha a chave do Web3Forms:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=sua-chave-aqui
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

## Scripts

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera o build de produção             |
| `npm run preview` | Visualiza o build localmente         |
| `npm run lint`    | Executa o ESLint                     |
| `npm run format`  | Formata o código com o Prettier      |

## Autor

Leonardo Doria — [LinkedIn](https://linkedin.com/in/leomvdoria) · [GitHub](https://github.com/St6nia)
