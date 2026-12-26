# Project memory

## Product intent & audience

- Site de contagem regressiva para a virada do ano (contagem + ano em destaque) voltado ao público da cidade celebrada.
- Idioma do usuário: português (Brasil). Responder sempre em português.

## Brand personality & voice

- Tom festivo, caloroso, comemorativo — celebra a virada do ano na cidade.
- Comunicação simples e amigável (explicações claras do que mudou).

## Visual design & UX direction

- Fundo visual: tema de réveillon na praia — foto de fogos de artifício sobre praia lotada à noite, em alta resolução, otimizada para carregamento rápido.
- Overlay escuro sobre a imagem de fundo para garantir legibilidade do texto.
- Estrutura preservada em trocas de fundo: título, contagem de dias/horas/minutos/segundos e ano grande no rodapé.

## Decisions, constraints & rationale

- Fundo trocado de vídeo para foto estática de fogos na praia (Pexels, licença gratuita), mantendo todo o restante igual.
- Imagens/mídia sempre de fontes licenciadas gratuitamente (Pexels), evitando problemas de direitos de uso.
- Texto do overlay permanece prioritário sobre o fundo.
- Preferência do usuário por mudanças mínimas: trocar apenas o que foi pedido, preservando o restante.

## Open questions & assumptions

- Fundo atual é horizontal; confirmar se deseja versão alternativa para mobile.
- Verificar se a performance em conexões lentas precisa de fallback (ex.: imagem mais leve).
- Oferecidas variantes de cena (fogos refletindo no mar, praia menos cheia); usuário ainda não escolheu.