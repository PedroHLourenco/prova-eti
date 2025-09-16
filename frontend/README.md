# Frontend - Aplicativo de Viagens

Este é o frontend do aplicativo de viagens desenvolvido em React Native com TypeScript e Expo.

## Estrutura do Projeto

```
src/
├── components/
│   ├── TripCard.tsx      # Componente para exibir informações de uma viagem
│   └── TripForm.tsx      # Formulário para criar/editar viagens
├── screens/
│   └── TripsScreen.tsx   # Tela principal com lista de viagens
├── services/
│   └── api.ts           # Serviço para comunicação com o backend
└── types/
    └── Trip.ts          # Tipos TypeScript para Trip e Destination
```

## Funcionalidades

- ✅ Listar viagens
- ✅ Criar nova viagem
- ✅ Editar viagem existente
- ✅ Excluir viagem
- ✅ Gerenciar destinos de cada viagem
- ✅ Validação de formulários
- ✅ Interface responsiva e intuitiva

## Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **TypeScript** - Tipagem estática
- **Expo** - Plataforma de desenvolvimento
- **React Native Safe Area Context** - Gerenciamento de área segura

## Como Executar

1. Certifique-se de ter o Node.js e npm instalados
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o projeto:
   ```bash
   npx expo start
   ```
4. Use o Expo Go no seu dispositivo móvel ou um emulador para visualizar o app

## Configuração da API

O aplicativo está configurado para se comunicar com o backend na URL `http://localhost:3000`. 

Para alterar a URL da API, edite o arquivo `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3000'; // Altere aqui
```

## Componentes Principais

### TripCard
Componente responsável por exibir as informações de uma viagem em formato de card, incluindo:
- Nome da viagem
- Período (data de início e fim)
- Preço formatado em reais
- Lista de destinos
- Botões para editar e excluir

### TripForm
Formulário completo para criação e edição de viagens com:
- Validação de campos obrigatórios
- Validação de formato de data (AAAA-MM-DD)
- Validação de preço
- Gerenciamento dinâmico de destinos
- Interface intuitiva com botões de ação

### TripsScreen
Tela principal que gerencia:
- Lista de viagens com FlatList
- Pull-to-refresh para atualizar dados
- Modal para formulário de criação/edição
- Estados de loading e empty state
- Integração com API

## Tipos de Dados

### Trip
```typescript
interface Trip {
  id: number;
  name: string;
  startDate: string; // AAAA-MM-DD
  endDate: string;   // AAAA-MM-DD
  price: string;
  destinations: Destination[];
}
```

### Destination
```typescript
interface Destination {
  id: number;
  name: string;
  trip?: Trip;
}
```

## Estilização

O aplicativo utiliza StyleSheet do React Native com:
- Paleta de cores moderna
- Design responsivo
- Componentes com sombras e bordas arredondadas
- Feedback visual para interações
- Layout otimizado para diferentes tamanhos de tela

