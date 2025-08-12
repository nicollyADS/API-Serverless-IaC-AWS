# **API Serverless IaC com AWS Lambda, DynamoDB e Cognito**

Esta API RESTful foi construída com AWS Lambda, API Gateway e DynamoDB, fornecendo funcionalidades para gerenciamento de itens, como inserção, atualização, obtenção e exclusão de itens. Todo o processo de infraestrutura foi implementado como **Infraestrutura como Código (IaC)**, utilizando o **Serverless Framework**, o que permite automatizar o provisionamento e gerenciamento da infraestrutura na AWS.

## **Tecnologias Utilizadas**
- **AWS Lambda (Node.js)**: Funções serverless para processamento de dados.
- **AWS API Gateway (RESTful API)**: Configuração dos endpoints da API.
- **Amazon DynamoDB**: Banco de dados NoSQL para armazenamento dos itens.
- **Serverless Framework**: Framework para facilitar o deploy e o gerenciamento da infraestrutura serverless.
- **Postman**: Para testes da API.

## **Objetivo**
Criar uma API para gerenciamento de itens, onde um usuário pode:
- **Inserir um item** no banco de dados DynamoDB.
- **Obter um item** pelo ID.
- **Atualizar o status** de um item.
- **Excluir um item** do banco.

A API utiliza o modelo serverless, aproveitando a escalabilidade automática das funções Lambda e a facilidade de gerenciamento de APIs com o API Gateway.

## **Endpoints da API**

### 1. **Inserir Item**
- **Método**: `POST`
- **URL**: `/item`
- **Payload de exemplo**:
    ```json
    {
      "item": "Nome do item"
    }
    ```
- **Resultado esperado**: Retorna um código 200 e o item inserido no DynamoDB com sucesso.

---

### 2. **Obter Itens**
- **Método**: `GET`
- **URL**: `/items`
- **Resultado esperado**: Retorna todos os itens inseridos pelo usuário.

---

### 3. **Obter Item por ID**
- **Método**: `GET`
- **URL**: `/items/{id}`
- **Resultado esperado**: Retorna os dados do item correspondente ao ID fornecido.

---

### 4. **Atualizar Item**
- **Método**: `PUT`
- **URL**: `/items/{id}`
- **Payload de exemplo**:
    ```json
    {
      "itemStatus": true
    }
    ```
- **Resultado esperado**: Retorna código 200 e o item atualizado no banco de dados.

---

### 5. **Excluir Item**
- **Método**: `DELETE`
- **URL**: `/items/{id}`
- **Resultado esperado**: Retorna código 200 e a mensagem de sucesso, com o item deletado do DynamoDB.

---

## **Como Testar**
1. **Testar com o Postman**:
    - Faça uma requisição para os endpoints da API.
    - Envie os dados necessários para a operação desejada (como JSON para `POST` e `PUT`).

---


## **Estrutura do Projeto**
- **serverless.yml**: Arquivo de configuração do Serverless Framework, onde estão definidos os endpoints, as funções Lambda e a infraestrutura do AWS (API Gateway e DynamoDB).
- **src/**: Pasta onde as funções Lambda estão localizadas.
    - **insertItem.js**: Função que insere um novo item no DynamoDB.
    - **fetchItems.js**: Função que retorna todos os itens do usuário.
    - **fetchItem.js**: Função que retorna um item específico pelo ID.
    - **updateItem.js**: Função que atualiza o status de um item.
    - **deleteItem.js**: Função que deleta um item do banco de dados.


## **Como Configurar o Projeto**

### Pré-requisitos:
- **Node.js** (v14 ou superior)
- **AWS CLI** configurado com credenciais de acesso
- **Serverless Framework** instalado (`npm install -g serverless`)

### Passos:
1. Clone o repositório:
    ```bash
    git clone <URL-do-repositório>
    cd <diretório-do-repositório>
    ```

2. Instale as dependências:
    ```bash
    npm install
    ```

3. Configure o `serverless.yml` com as credenciais do AWS e os parâmetros específicos do seu projeto.

4. Faça o deploy da aplicação:
    ```bash
    serverless deploy
    ```

5. Após o deploy, o Serverless Framework irá retornar a URL da API e outros detalhes importantes.

---

## **Resultado Esperado**
- **API Gateway**: Endpoint da API exposto.
- **Lambda**: Funções serverless que realizam o processamento.
- **Cognito**: Controle de acesso e autenticação via JWT.
- **DynamoDB**: Tabela onde os itens são armazenados.

---

## **Prints de Verificação**
- **Functions Lambda**: ![Lambda Function](screenshots/Lambda-functions.png)
- **Resources API Gateway**: ![API Gateway](screenshots/ApiGateway-resources.png)
- **Items DynamoDB**: ![DynamoDB](screenshots/DynamoDB-items.png)




