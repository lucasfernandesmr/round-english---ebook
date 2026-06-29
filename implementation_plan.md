# Plano de Implementação: Landing Page Ultra-Premium "Inglês para Entrevistas de Jovem Aprendiz"

Este plano descreve o design e a estrutura detalhados de uma landing page de alto padrão para venda do ebook "Inglês para Entrevistas de Jovem Aprendiz", focada em conversão, acessibilidade, SEO de ponta e performance.

---

## Proposta de Cores e Estilo Visual (Apple-Inspired)

- **Cor Primária**: Azul Escuro Profundo (`#0A3D91` ou `#002B49` como base escura, `#1D4ED8` para variações).
- **Cor Secundária**: Cinza Claro Apple (`#F5F5F7` e `#E8E8ED`).
- **Destaque/Acento (Gold)**: Dourado Premium (`#D4AF37` ou `#C5A059` para botões primários e pontos de conversão).
- **Tipografia**: Google Fonts - *Outfit* (títulos dinâmicos e elegantes) e *Inter* (corpo de texto limpo e legível).
- **Efeitos Premium**: Glassmorphism sutil (`backdrop-filter: blur(16px)` com bordas translúcidas), sombras profundas e suaves (`box-shadow: 0 20px 40px rgba(0,0,0,0.06)`), e micro-interações táteis e suaves ao passar o mouse.
- **Animações**: Transições suaves baseadas em `fade-in`, `scale-up`, e `blur-in` usando o `IntersectionObserver` do JavaScript para acionar classes CSS conforme a rolagem do usuário.

---

## Estrutura do Projeto

Os arquivos serão criados na pasta `/Users/lucas/.gemini/antigravity/scratch/ingles-entrevistas-jovem-aprendiz/`:

1. `index.html` - Estrutura semântica, SEO completo (Open Graph, Twitter Cards, JSON-LD Schema.org) e atributos de acessibilidade (ARIA, `tabindex`).
2. `styles.css` - Design de alta qualidade com variáveis CSS, responsivo (mobile-first), efeitos de hover, animações de rolagem e botões.
3. `script.js` - Rolagem suave, animações por Intersection Observer, FAQ acordeão interativo, lógica do botão flutuante e fechamento de avisos.
4. `assets/ebook-cover.png` - Mockup 3D premium da capa do Ebook gerado através da ferramenta de IA.
5. `assets/preview-page1.png` e `assets/preview-page2.png` - Prévia visual de páginas internas do ebook para aumentar a tangibilidade do produto.

---

## Estrutura Detalhada de Seções (Ordem do Fluxo de Vendas)

1. **Barra de Navegação Fixa (Sticky Navbar)**
   - Logo minimalista e links de âncora elegantes (Benefícios, Conteúdo, Depoimentos, FAQ).
   - Botão de ação discreto, mas perceptível: *"Quero meu Ebook"*.
   - Efeito Glassmorphism que se mistura sutilmente com o fundo da página.

2. **Hero Section (O Primeiro Impacto)**
   - Título marcante: *"Passe na entrevista de Jovem Aprendiz mesmo sem falar inglês fluentemente."*
   - Subtítulo com tom profissional e realista (foco em preparação, sem promessas irrealistas de aprovação garantida).
   - Botão CTA dourado de alto contraste.
   - Mockup 3D premium do Ebook com efeito de leve flutuação (parallax sutil).

3. **Diferenciais: Nosso Ebook vs. Materiais Genéricos**
   - Tabela comparativa interativa ou cartões lado a lado demonstrando por que este material é focado no mercado brasileiro de Jovem Aprendiz, enquanto outros são apenas gramática genérica.

4. **Benefícios Reais (Cartões Premium)**
   - Grid moderno com 6 cartões (Perguntas reais, respostas prontas, tradução, pronúncia simplificada, dicas anti-erros e expressões favoritas).

5. **Antes e Depois (Preparação Consciente)**
   - Comparação visual mostrando:
     - **Antes**: Insegurança, respostas vagas, travamentos na entrevista.
     - **Depois**: Roteiro estruturado, respostas prontas na ponta da língua, calma e segurança para responder.
     - *Nota de Transparência*: Frase informativa esclarecendo que o ebook é um guia preparatório e não garante contratação (alinhado com as diretrizes do cliente).

6. **Conteúdo Detalhado (O que você vai aprender)**
   - Blocos elegantes com ícones modernos detalhando a grade do ebook (desde "como se apresentar" até "finalizar com confiança").

7. **Prévia Visual (Páginas Internas)**
   - Galeria/Carousel sutil exibindo páginas internas estilizadas para dar tangibilidade ao produto (ex: design premium de tabelas de vocabulário, dicas visuais).

8. **Para Quem É (Alinhamento de Expectativas)**
   - Seção dividida entre Jovem Aprendiz, Estágio, Primeiro Emprego e pessoas com Inglês Básico.

9. **Super Bônus Exclusivos**
   - 4 cartões com bordas douradas e rótulo "GRÁTIS" contendo: Checklist, Guia de Pronúncia, Frases Extras e Mini Vocabulário.

10. **Depoimentos (Prova Social Placeholder)**
    - 3 depoimentos premium em formato de carrossel ou grade com marcação clara: *"Depoimento demonstrativo (será substituído por relato de cliente real)"*.

11. **Garantia Incondicional & Acesso Imediato**
    - Selo de garantia de 7 dias e aviso de entrega digital imediata pós-compra.

12. **FAQ (Perguntas Frequentes Acordeão)**
    - Acordeão animado respondendo a dúvidas chaves.

13. **CTA Final (A Última Chamada)**
    - Título persuasivo: *"Seu primeiro emprego pode começar por uma boa entrevista."*
    - Botão dourado de conversão.

14. **Botão de Compra Flutuante (Scroll Triggered)**
    - Botão flutuante minimalista (no canto inferior direito/esquerdo) que aparece após o usuário rolar a Hero Section, mantendo o CTA sempre disponível.

15. **Rodapé Profissional**
    - Contato, links para Políticas de Privacidade, Termos de Uso e aviso de direitos autorais.

---

## Otimizações de SEO, Acessibilidade e Performance

- **SEO**:
  - Tags `<meta>` completas para indexação (Google, Facebook Open Graph, Twitter Cards).
  - Schema.org estruturado em JSON-LD (`Product` com oferta do Ebook).
  - Títulos hierarquizados (`h1`, `h2`, `h3`) sem repetições de `h1`.
- **Acessibilidade**:
  - Uso de cores com contraste em conformidade com as diretrizes WCAG AA.
  - Atributos `aria-expanded` para o FAQ e `aria-label` para botões sem texto longo.
  - Suporte total à navegação via teclado (`tabindex` e estilos `:focus-visible` bem definidos).
- **Performance**:
  - CSS nativo otimizado (sem bibliotecas externas pesadas).
  - Utilização de ícones SVG inline para evitar requisições extras HTTP e renderização imediata.
  - Imagens com atributo `loading="lazy"` e dimensões explícitas.

---

## Plano de Verificação

- **Verificação Visual**: Layout testado em resoluções mobile (Safari/Chrome no iOS) e desktop (Safari, Chrome, Firefox).
- **Navegação por Teclado**: Garantir que o foco flua corretamente por todos os elementos interativos.
- **Validação de Código**: Conferir a estrutura do JSON-LD Schema.org e a validade semântica do HTML5.
- **Walkthrough**: Criação de um relatório detalhado com fotos/vídeos das seções finalizadas.
