import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Modal,
} from "react-native";
import { Trip, CreateTripDto, UpdateTripDto } from "../types/trips";
import { apiService } from "../services/api";
import { TripCard } from "../components/TripCard";
import { TripForm } from "../components/TripForm";

export const TripsScreen: React.FC = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | undefined>();

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      setLoading(true);
      const tripsData = await apiService.getTrips();
      setTrips(tripsData);
    } catch (error) {
      Alert.alert(
        "Erro",
        (error as Error).message || "Não foi possível carregar as viagens"
      );
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  };

  const handleCreateTrip = async (tripData: CreateTripDto) => {
    try {
      await apiService.createTrip(tripData);
      setShowForm(false);
      await loadTrips();
      Alert.alert("Sucesso", "Viagem criada com sucesso!");
    } catch (error) {
      Alert.alert(
        "Erro",
        (error as Error).message || "Não foi possível criar a viagem"
      );
    }
  };

  const handleUpdateTrip = async (tripData: UpdateTripDto) => {
    if (!editingTrip) return;

    try {
      await apiService.updateTrip(editingTrip.id, tripData);
      setShowForm(false);
      setEditingTrip(undefined);
      await loadTrips();
      Alert.alert("Sucesso", "Viagem atualizada com sucesso!");
    } catch (error) {
      Alert.alert(
        "Erro",
        (error as Error).message || "Não foi possível atualizar a viagem"
      );
    }
  };

  const handleDeleteTrip = async (id: number) => {
    try {
      await apiService.deleteTrip(id);
      await loadTrips();
      Alert.alert("Sucesso", "Viagem excluída com sucesso!");
    } catch (error) {
      Alert.alert(
        "Erro",
        (error as Error).message || "Não foi possível excluir a viagem"
      );
    }
  };

  const handleEditTrip = (trip: Trip) => {
    setEditingTrip(trip);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTrip(undefined);
  };

  const handleFormSubmit = async (tripData: CreateTripDto | UpdateTripDto) => {
    if (editingTrip) {
      await handleUpdateTrip(tripData as UpdateTripDto);
    } else {
      await handleCreateTrip(tripData as CreateTripDto);
    }
  };

  const renderTripItem = ({ item }: { item: Trip }) => (
    <TripCard trip={item} onEdit={handleEditTrip} onDelete={handleDeleteTrip} />
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Nenhuma viagem encontrada</Text>
      <Text style={styles.emptySubtext}>
        Toque no botão "Nova Viagem" para criar sua primeira viagem
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Viagens</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(true)}
        >
          <Text style={styles.addButtonText}>Nova Viagem</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={trips}
        renderItem={renderTripItem}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={
          trips.length === 0 ? styles.emptyList : undefined
        }
      />

      {showForm && (
        <Modal
          visible={showForm}
          animationType="slide"
          onRequestClose={handleCancelForm}
        >
          <TripForm
            trip={editingTrip}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelForm}
          />
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  addButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  emptyList: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
});

export default TripsScreen;
