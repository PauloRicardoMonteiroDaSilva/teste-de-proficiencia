# 📖 Plataforma Interativa de Testes de Proficiência Leitora

## Sobre o Projeto
Esta é uma aplicação web desenvolvida para ajudar estudantes a praticar para testes de proficiência em leitura de textos acadêmicos em inglês.  
A plataforma apresenta **10 testes pré-definidos**, cada um focado em um tema transversal, permitindo que os usuários resolvam as questões de forma interativa e recebam **feedback imediato com justificativas detalhadas**.

O objetivo é fornecer uma **ferramenta de estudo local, rápida e acessível** para aprimorar as competências de interpretação de texto.

---

## ✨ Funcionalidades

- **Seleção de Testes**: Interface limpa para escolher entre 10 temas acadêmicos.
- **Ambiente de Teste Interativo**: Layout de duas colunas que mantém o texto de leitura sempre visível.
- **Navegação Simples**: Botões para avançar, retroceder e finalizar o teste.
- **Temporizador**: Um cronômetro de 60 minutos para simular as condições de um exame real.
- **Resultados Detalhados**: Ao finalizar, o usuário recebe sua pontuação e um resumo completo, destacando as respostas corretas e incorretas.
- **Feedback de Aprendizagem**: Cada pergunta na página de resultados inclui uma justificativa detalhada para facilitar o estudo.

---

## 💻 Tecnologias Utilizadas

- **HTML5** → Estrutura da aplicação.  
- **CSS3 / Tailwind CSS** → Estilização e design responsivo.  
- **JavaScript (Vanilla)** → Lógica interativa e carregamento dos testes.  

---

## 🚀 Como Executar o Projeto Localmente (VS Code)

### Pré-requisitos
- **Visual Studio Code** instalado.
- Extensão **Live Server** instalada no VS Code.

> **Por que usar o Live Server?**  
> O projeto carrega os ficheiros de teste (`.json`) da pasta `data`. Por razões de segurança, os navegadores bloqueiam este tipo de funcionalidade se você abrir o `index.html` diretamente.  
> O Live Server cria um pequeno servidor local que permite que a aplicação funcione corretamente.

---

### Passos para a Execução

1. **Estrutura de Pastas**  
   Certifique-se de que a sua pasta de projeto (`projeto-testes`) está organizada da seguinte forma:

   /projeto-testes/
├── data/
│ ├── test_1.json
│ ├── test_2.json
│ ├── ... (outros 8 ficheiros .json)
├── index.html
├── script.js
├── style.css
├── README.md


2. **Abrir o Projeto no VS Code**  
- Abra o VS Code.  
- Vá em `File > Open Folder...` e selecione a pasta `projeto-testes`.

3. **Iniciar o Live Server**  
- No explorador de arquivos do VS Code, clique com o **botão direito** no arquivo `index.html`.  
- Selecione **"Open with Live Server"**.

*(Imagem ilustrativa de menu de contexto no VS Code mostrando a opção "Open with Live Server")*

4. **Pronto!**  
O navegador padrão abrirá automaticamente com a aplicação funcionando.  
Qualquer alteração salva nos arquivos será refletida instantaneamente no navegador.

---