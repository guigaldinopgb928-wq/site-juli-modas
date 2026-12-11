# Juli Modas: site institucional com vitrine para loja de roupas

Site de uma página para a Juli Modas, loja de moda feminina em Porangaba (SP). O objetivo é levar quem chega pelo Instagram até a conversa no WhatsApp, mostrando as categorias, os produtos em destaque e a loja física.

## O problema

Lojas de bairro vendem pelo Instagram e pelo WhatsApp, mas o perfil não reúne bem catálogo, localização e contato: quem chega por um anúncio precisa rolar o feed para entender o que a loja vende e como comprar.

## O que o site tem

- **Abertura com vídeo** em versões separadas para desktop e celular.
- **Seções:** apresentação da marca, categorias em carrossel, produtos em destaque, história editorial, Instagram, sinais de confiança (endereço com rota, atendimento pelo WhatsApp e envio para todo o Brasil) e chamada final.
- **Animações de rolagem** com GSAP ScrollTrigger e Framer Motion, e rolagem suave com Lenis.
- **Botões que abrem o WhatsApp** com mensagem pronta e o Google Maps com a rota até a loja.
- **Esqueletos de carregamento** enquanto as imagens chegam e página 404 própria.

## Decisões técnicas

| Decisão | Motivo |
| --- | --- |
| Dados da loja, produtos, categorias e links em `src/data/` | Trocar um produto ou o telefone não exige mexer nos componentes |
| Componentes por seção (`src/components/sections/`) | Cada parte da página pode ser reordenada ou removida sem afetar as outras |
| Bibliotecas de animação em um pacote separado no build (`manualChunks`) | O código das animações fica num arquivo próprio, que o navegador guarda em cache separado do restante |
| Imagens em WebP e vídeo próprio para celular | Página mais leve para quem acessa pelo celular, vindo do Instagram |

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · GSAP + ScrollTrigger · Framer Motion · Lenis · Lucide

## Como rodar

```bash
npm install
npm run dev
npm run build && npm run preview
```

## Estrutura

```
src/components/sections/  Seções da página (Hero, Categorias, Destaques, Instagram...)
src/components/motion/    Componentes de animação reutilizáveis
src/data/                 Marca, produtos, categorias e depoimentos
public/assets/            Imagens e vídeos
```

## Próximos passos

- Trocar o link de compra provisório (`checkout-placeholder`) pelo checkout real da loja.
- Painel simples para a própria loja atualizar os produtos em destaque.
