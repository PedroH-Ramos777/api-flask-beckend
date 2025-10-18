# 🌐 Projeto Flask Interativo

Um projeto simples e dinâmico desenvolvido com **Flask**, **HTML**, **CSS** e **JavaScript**, com o objetivo de demonstrar a interação entre o usuário e o servidor, além de um front-end responsivo e interativo.

-----

## ✨ Demonstração (Preview)

*(Sugestão: **Adicione aqui o GIF ou a imagem** mostrando a interação do usuário e a resposta dinâmica do servidor.)*

-----

## 🚀 Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| 🐍 **Flask** | Framework Python leve para o backend. |
| ⚡ **JavaScript** | Interação e manipulação dinâmica no front-end. |
| 🧱 **HTML5** | Estrutura semântica da interface. |
| 🎨 **CSS3** | Estilização moderna e responsiva (`style.css`). |

-----

## 💡 Funcionalidades Principais

O projeto demonstra um fluxo de trabalho dinâmico entre o cliente e o servidor:

1.  **Coleta de Dados:** Recebe informações do usuário via formulário.
2.  **Processamento:** O backend Flask processa os dados recebidos.
3.  **Resposta Dinâmica:** Retorna uma resposta personalizada exibida diretamente na tela.
4.  **Feedback Visual:** Utiliza JavaScript para animações e feedback visual imediato.

-----

## 🛠️ Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto localmente.

### 1\. Clonar o Repositório

```bash
git https://github.com/desv-jorge/Exercise-Backend.git
cd Exercise-Backend
```

### 2\. Configurar o Ambiente Virtual

É altamente recomendado o uso de um ambiente virtual (`venv`) para isolar as dependências.

```bash
# Cria o ambiente virtual
python -m venv venv
```

### 3\. Ativar o Ambiente

| Sistema Operacional | Comando para Ativar |
| :--- | :--- |
| **Windows (CMD)** | `venv\Scripts\activate` |
| **Windows (PowerShell)** | `.\venv\Scripts\Activate.ps1` |
| **Linux/Mac** | `source venv/bin/activate` |

### 4\. Instalar as Dependências

Com o ambiente virtual ativo, instale os pacotes necessários:

```bash
pip install -r requirements.txt
```

### 5\. Executar o Servidor Flask

Inicie a aplicação:

```bash
python app.py
```

### 6\. Acessar a Aplicação

Abra seu navegador e acesse o endereço:

👉 [http://127.0.0.1:5000](http://127.0.0.1:5000)

-----

## 📁 Estrutura do Projeto

```
📦 flask-interativo
├── app.py              # Aplicação principal Flask
├── requirements.txt    # Dependências do projeto
├── .gitignore          # Arquivos e pastas a serem ignorados
├── static/
│   ├── css/
│   │   └── style.css   # Estilos CSS
│   └── js/
│       └── script.js   # Lógica e interações JavaScript
└── templates/
    └── index.html      # Página inicial (Front-end)
```

-----

## 🚀 Próximos Passos (To Do)

  * [ ] Adicionar banco de dados SQLite para armazenar respostas ou interações.
  * [ ] Criar rotas adicionais para páginas ou funcionalidades diferentes.
  * [ ] Implementar API REST para comunicação mais moderna com o front-end (em vez de *form submission* tradicional).

-----

## 🧑‍💻 Autor

| Detalhe | Contato |
| :--- | :--- |
| **Nome** | Nathanael Jorge dos Santos |
| **Formação** | Desenvolvedor Full Stack em formação | FAPESQ | UEPB |
| **Email** | 📧 nathanaeljorge.dev@gmail.com |

-----

## 📄 Licença

Este projeto está licenciado sob a [MIT License](https://www.google.com/search?q=LICENSE).

-----