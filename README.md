# BodyTrack — base inicial

Aplicação web React + TypeScript + Vite, com Tailwind CSS, Recharts e persistência local via Dexie/IndexedDB.

## Requisitos
- Node.js 20.19+ ou 22.12+
- npm

## Executar
```bash
npm install
npm run dev
```

## Validar build
```bash
npm run build
```

## O que está implementado
- Dashboard responsivo com perfil e metas iniciais.
- Configurações editáveis persistidas no IndexedDB.
- Registro de peso com criação, edição, exclusão, validação e gráfico.
- Navegação desktop e menu lateral móvel (estrutura pronta para navegação inferior em etapas seguintes).
- Estrutura separada em `components`, `pages`, `services` e `types`.

## Persistência
Banco `BodyTrackDB` no IndexedDB do navegador. Os dados não são enviados a servidores. Limpar os dados do site/navegador pode apagar os registros; exportação/backup será uma etapa futura.

## Próximas etapas sugeridas
Alimentação com diário e dados nutricionais fornecidos/confirmados, medidas corporais, fotos, atividades, relatórios, backup/exportação e PWA com service worker/manifest.
