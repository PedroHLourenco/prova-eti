import { Trip, CreateTripDto, UpdateTripDto } from "../types/trips";

const API_BASE = "http://localhost:3000";

export const apiService = {
  async testConnection(): Promise<any> {
    try {
      console.log('[DEBUG] Testando conexão com a API...');
      const response = await fetch(`${API_BASE}/trips/test`);
      const data = await response.json();
      console.log('[DEBUG] Resposta do teste:', data);
      return data;
    } catch (error: any) {
      console.error('[DEBUG] Erro no teste de conexão:', error);
      throw new Error(`Erro ao testar conexão: ${error.message}`);
    }
  },

  async getTrips(): Promise<Trip[]> {
    try {
      const response = await fetch(`${API_BASE}/trips`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao buscar viagens: ${error.message}`);
    }
  },

  async getTrip(id: number): Promise<Trip> {
    try {
      const response = await fetch(`${API_BASE}/trips/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao buscar viagem: ${error.message}`);
    }
  },

  async createTrip(tripData: CreateTripDto): Promise<Trip> {
    try {
      const response = await fetch(`${API_BASE}/trips`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tripData),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao criar viagem: ${error.message}`);
    }
  },

  async updateTrip(id: number, tripData: UpdateTripDto): Promise<Trip> {
    try {
      const response = await fetch(`${API_BASE}/trips/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tripData),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao atualizar viagem: ${error.message}`);
    }
  },

  async deleteTrip(id: number): Promise<void> {
    console.log(`[DEBUG] Tentando excluir viagem ID: ${id}`);
    console.log(`[DEBUG] URL: ${API_BASE}/trips/${id}`);
    
    try {
      const response = await fetch(`${API_BASE}/trips/${id}`, {
        method: "DELETE",
      });

      console.log(`[DEBUG] Response status: ${response.status}`);
      console.log(`[DEBUG] Response ok: ${response.ok}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[DEBUG] Error response: ${errorText}`);
        throw new Error(
          `HTTP ${response.status}: ${response.statusText} - ${errorText}`
        );
      }

      console.log(`[DEBUG] Viagem ${id} excluída com sucesso`);
    } catch (error: any) {
      console.error(`[DEBUG] Erro ao excluir viagem:`, error);
      throw new Error(`Erro ao excluir viagem: ${error.message}`);
    }
  },

  async addDestination(tripId: number, name: string): Promise<Trip> {
    try {
      const response = await fetch(`${API_BASE}/trips/${tripId}/destinations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao adicionar destino: ${error.message}`);
    }
  },

  async removeDestination(
    tripId: number,
    destinationId: number
  ): Promise<Trip> {
    try {
      const response = await fetch(
        `${API_BASE}/trips/${tripId}/destinations/${destinationId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error: any) {
      throw new Error(`Erro ao remover destino: ${error.message}`);
    }
  },
};
