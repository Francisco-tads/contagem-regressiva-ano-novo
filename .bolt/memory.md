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
- Estrutura: título, contagem de dias/horas/minutos/segundos, caixa de mensagem personalizada, editor de mensagem e ano grande no rodapé.
- Caixa de mensagem: glassmorphism (vidro fosco translúcido), borda clara, cantos arredondados, sombra suave, texto em itálico, entrada animada (slide-up sutil).
- Editor na tela: campo de texto com rótulo "Personalizar mensagem" + botão branco "Salvar mensagem" abaixo da caixa; feedback de sucesso com aviso verde "Mensagem salva!" e campo limpo após salvar.
- Responsividade: caixa de mensagem mais compacta no mobile para não espremer a contagem.

## Decisions, constraints & rationale

- Fundo trocado de vídeo para foto estática de fogos na praia (Pexels, licença gratuita), mantendo todo o restante igual.
- Imagens/mídia sempre de fontes licenciadas gratuitamente (Pexels).
- Texto do overlay prioritário sobre o fundo.
- Preferência do usuário por mudanças mínimas: trocar apenas o que foi pedido, preservando o restante.
- Mensagem padrão personalizada com o nome da cidade ("Feliz Ano Novo, Petrolina - PE!...").
- Mensagem personalizada editável e salva pelo próprio usuário na tela; persistida localmente no navegador (localStorage). Padrão de interação: salvar troca a mensagem na hora, mostra confirmação e limpa o campo.

## Open questions & assumptions

- Persistência atual é local (apenas no navegador de quem editou); oferecido backend/banco de dados para salvar a mensagem para todos os visitantes — usuário ainda não confirmou.
- Fundo atual é horizontal; confirmar se deseja versão alternativa para mobile.
- Verificar necessidade de fallback de imagem mais leve para conexões lentas.
- Variantes de cena (fogos refletindo no mar, praia menos cheia) oferecidas; usuário ainda não escolheu.