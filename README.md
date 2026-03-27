# 🛒 InfoCom - Prática React 03

Este repositório contém a implementação da página de carrinho de compras e a gestão de estado global do projeto **InfoCom**. A aplicação permite a adição de produtos, controle de quantidades, cálculo de totais e persistência de dados.

## 🚀 Funcionalidades

- **Estado Global:** Gerenciamento do carrinho utilizando a Context API do React e `useReducer`.
- **Adição e Remoção:** Funcionalidade para adicionar produtos a partir da Home ou da página de detalhes, e remover itens do carrinho.
- **Controle de Quantidade:** Botões de incremento e decremento (`+` e `-`) que atualizam o subtotal dinamicamente.
- **Integração com Navbar:** Badge no ícone do carrinho exibindo a quantidade total de itens atualizada em tempo real.
- **Persistência de Dados:** Uso do `localStorage` para manter os itens no carrinho mesmo após o recarregamento da página.
- **Formatação:** Valores monetários formatados para o padrão brasileiro (BRL).

## 🛠️ Tecnologias Utilizadas

- **React** (com Vite)
- **Context API** (para gerenciamento de estado global)
- **Hooks:** `useReducer`, `useContext`, `useEffect`
- **React Router Dom** (para navegação entre as páginas `/`, `/products/:id` e `/cart`)
- **CSS** (estilização)

## 📦 Como rodar o projeto localmente

1. Clone este repositório:
   ```bash
   git clone [https://github.com/Netin0007/React-Pratica03.git](https://github.com/Netin0007/React-Pratica03.git)
