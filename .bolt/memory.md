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
- Estrutura: título, contagem de dias/horas/minutos/segundos, caixa de mensagem personalizada e ano grande no rodapé.
- Caixa de mensagem "Feliz Ano Novo": estilo glassmorphism (vidro fosco translúcido), borda clara delicada, cantos arredondados, sombra suave, texto em itálico, entrada animada (slide-up sutil ao carregar).
- Responsividade: caixa de mensagem mais compacta no mobile para não espremer a contagem.

## Decisions, constraints & rationale

- Fundo trocado de vídeo para foto estática de fogos na praia (Pexels, licença gratuita), mantendo todo o restante igual.
- Imagens/mídia sempre de fontes licenciadas gratuitamente (Pexels), evitando problemas de direitos de uso.
- Texto do overlay permanece prioritário sobre o fundo.
- Preferência do usuário por mudanças mínimas: trocar apenas o que foi pedido, preservando o restante.
- Mensagem de ano novo adicionada como caixa elegante abaixo da contagem, seguindo a estética festiva existente; texto atual genérico, personalizável sob solicitação (ex.: citar nome da cidade).

## Open questions & assumptions

- Usuário ainda não personalizou o texto da mensagem (ex.: com nome da cidade); oferta de atualização pendente.
- Fundo atual é horizontal; confirmar se deseja versão alternativa para mobile.
- Verificar se a performance em conexões lentas precisa de fallback (ex.: imagem mais leve).
- Oferecidas variantes de cena (fogos refletindo no mar, praia menos cheia); usuário ainda não escolheu.