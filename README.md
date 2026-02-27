# 🎬 Movies App — Minha Jornada de Aprendizado (com IA como parceira)

Este repositório é um relato honesto e técnico da minha evolução construindo uma aplicação moderna de catálogo de filmes/séries. Eu quis ir além do “copiar e colar”: fiz **a integração da API** e **criei uma das telas na mão**, e depois **usei IA** para acelerar as demais partes e refatorações — sempre com senso crítico e mantendo boas práticas.

**Como foi construído**
- Integração da API TMDB: feita manualmente, estruturando serviços com Axios, tipagem forte e tratamento de erros.
- Tela feita “na mão”: pelo menos uma tela-chave foi desenvolvida manualmente (ex.: listagem/destaque e fluxo de detalhes), garantindo entendimento profundo do layout, estado e UX.
- IA como par: utilizei IA para acelerar boilerplates, sugerir tipagens TypeScript, otimizações de performance e ajustes de lint/arquitetura. As decisões de arquitetura e regras de negócio foram tomadas por mim.

---

## 🛠️ Visão Técnica do Sistema

- Framework: **Next.js 16 (App Router)** com **React 19**
- Linguagem: **TypeScript**
- Estilos: **SASS/SCSS**
- Data Fetching: **Axios** via camada de serviços
- Imagens: **next/image** otimizado (com `image.tmdb.org` permitido no `next.config.ts`)

### Fluxo de Dados
1. Camada de serviços ([api.ts](src/services/api.ts)) centraliza chamadas para a **TMDB API**: filmes populares, séries e vídeos (trailers).
2. Componentes consomem dados tipados (`Movie`, `TVShow`, `Content`), com mapeamentos robustos para evitar `any`.
3. UI com componentes modulares: **Hero**, **MovieList**, **MovieCard**, **Modal**, **Navbar**.

### Otimizações importantes
- Imagens com `next/image` (poster em `w500`, backdrop em `w1280`) para **melhor LCP** e uso de banda consciente.
- Web Vitals coletados no cliente para monitorar **CLS/LCP/TTFB/FCP/INP**.
- Lint com foco em **Core Web Vitals** e correções de hooks/tipagem para estabilidade.

---

## 🔌 Integração da API (TMDB)

- Endpoints consumidos: `discover/movie`, `discover/tv`, `movie/top_rated`, `tv/top_rated`, `/{type}/{id}/videos`.
- Tipagem forte e mapeamentos garantem segurança e previsibilidade ao renderizar.
- Tratamento de erros com fallback seguro (ex.: trailer indisponível).

**Referências de estudo**
- Vídeo que estudei para a criação do projeto (YouTube): [**cole o link do vídeo aqui**.](https://youtu.be/ZxZy4LhXlE0?si=TVtQ3Ib0ak2uCZTR)
- Documentação oficial da TMDB: https://developers.themoviedb.org/3

---

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Chave de API da TMDB (recomendado)

### Passo a passo
1. Clone:
   ```bash
   git clone https://github.com/TheusCampos/Site-Filmes-com-REACT-e-TypeScript-e-consumo-de-API.git
   cd movies-app
   ```
2. Instale:
   ```bash
   npm install
   # ou
   yarn install
   ```
3. Variáveis de ambiente (opcional, mas recomendado):
   ```env
   NEXT_PUBLIC_TMDB_API_KEY=sua_chave_aqui
   ```
4. Desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesso:
   - http://localhost:3000 (dev)
   - Em produção local, foi validado também em http://localhost:3002

---

## 📚 Aprendizados e Desafios

- TypeScript: tipagem das respostas da TMDB (interfaces e mapeamentos) para evitar `undefined` em runtime.
- App Router: separação clara de Client/Server Components e melhores métricas de performance.
- Estado e UX: coordenação de modais, listas e busca sem depender de libs pesadas.
- Performance: imagens otimizadas, Web Vitals monitorados e correções de hooks (evitando acessos a funções antes da declaração e setState inadequado em efeitos).

---

<div align="center">
  <sub>Feito por Matheus campos, estudo contínuo e apoio cirúrgico de IA.</sub>
</div>
