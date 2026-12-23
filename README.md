# portfolio-nextjs

Site de portfólio pessoal de **Rodrigo Lopes da Silva**, construído com **Next.js (App Router) + TypeScript**. Projeto de portfólio: apresenta perfil, stack, experiência e projetos, sem métricas ou resultados inventados.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- CSS puro (sem framework de estilos)

## Como rodar

Pré-requisito: Node.js 18.18 ou superior.

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000 no navegador.

## Scripts

| Comando             | Descrição                              |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento            |
| `npm run build`     | Build de produção                      |
| `npm run start`     | Sobe o build de produção               |
| `npm run typecheck` | Verifica os tipos com `tsc --noEmit`   |

## Estrutura

```
app/
  layout.tsx    # layout raiz + metadados
  page.tsx      # página principal (perfil, stack, experiência, projetos)
  globals.css   # estilos globais
components/
  Section.tsx   # seção reutilizável da página
data/
  profile.ts    # dados do perfil exibidos na página
```

Para atualizar o conteúdo, edite `data/profile.ts`.
