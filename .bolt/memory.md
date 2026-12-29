# Project memory

## Product intent & audience

- Site de contagem regressiva para a virada do ano (contagem + ano em destaque) voltado ao público da cidade celebrada.
- Cidade celebrada: Petrolina - PE.
- Idioma do usuário: português (Brasil). Responder sempre em português.

## Brand personality & voice

- Tom festivo, caloroso, comemorativo — celebra a virada do ano na cidade.
- Comunicação simples e amigável (explicações claras do que mudou).

## Visual design & UX direction

- Fundo visual: tema de réveillon na praia — foto de fogos de artifício sobre praia lotada à noite, alta resolução, otimizada para carregamento rápido.
- Overlay escuro sobre a imagem de fundo para legibilidade do texto.
- Estrutura atual: título, contagem de dias/horas/minutos/segundos, caixa de mensagem com vidro e ano grande no rodapé.
- Caixa de mensagem: glassmorphism (vidro fosco translúcido), borda clara, cantos arredondados, sombra suave, texto em itálico.
- Responsividade: caixa de mensagem mais compacta no mobile para não espremer a contagem.

## Decisions, constraints & rationale

- Fundo trocado de vídeo para foto estática de fogos na praia (Pexels, licença gratuita).
- Imagens/mídia sempre de fontes licenciadas gratuitamente (Pexels).
- Texto do overlay prioritário sobre o fundo.
- Preferência do usuário por mudanças mínimas: trocar apenas o que foi pedido, preservando o restante.
- Mensagem padrão personalizada com o nome da cidade ("Feliz Ano Novo, Petrolina - PE!...").
- Editor de mensagem e botão de salvar foram removidos a pedido do usuário, junto com a persistência em localStorage; mudanças na mensagem agora são feitas diretamente pelo assistente sob solicitação.

## Open questions & assumptions

- Fundo atual é horizontal; confirmar se deseja versão alternativa para mobile.
- Verificar necessidade de fallback de imagem mais leve para conexões lentas.
- Variantes de cena (fogos refletindo no mar, praia menos cheia) oferecidas; usuário ainda não escolheu.