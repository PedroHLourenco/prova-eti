import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Trip, CreateTripDto, UpdateTripDto } from '../types/trips';

interface TripFormProps {
  trip?: Trip;
  onSubmit: (tripData: CreateTripDto | UpdateTripDto) => void;
  onCancel: () => void;
}

export const TripForm: React.FC<TripFormProps> = ({ trip, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [price, setPrice] = useState('');
  const [destinations, setDestinations] = useState<{ name: string }[]>([]);
  const [newDestination, setNewDestination] = useState('');

  useEffect(() => {
    if (trip) {
      setName(trip.name);
      setStartDate(trip.startDate);
      setEndDate(trip.endDate);
      setPrice(trip.price);
      setDestinations(trip.destinations.map(d => ({ name: d.name })));
    }
  }, [trip]);

  const addDestination = () => {
    if (newDestination.trim()) {
      setDestinations([...destinations, { name: newDestination.trim() }]);
      setNewDestination('');
    }
  };

  const removeDestination = (index: number) => {
    setDestinations(destinations.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Erro', 'Nome da viagem é obrigatório');
      return;
    }

    if (!startDate.trim()) {
      Alert.alert('Erro', 'Data de início é obrigatória');
      return;
    }

    if (!endDate.trim()) {
      Alert.alert('Erro', 'Data de fim é obrigatória');
      return;
    }

    if (!price.trim()) {
      Alert.alert('Erro', 'Preço é obrigatório');
      return;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(startDate)) {
      Alert.alert('Erro', 'Data de início deve estar no formato AAAA-MM-DD');
      return;
    }

    if (!dateRegex.test(endDate)) {
      Alert.alert('Erro', 'Data de fim deve estar no formato AAAA-MM-DD');
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      Alert.alert('Erro', 'Data de início deve ser anterior à data de fim');
      return;
    }

    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber) || priceNumber <= 0) {
      Alert.alert('Erro', 'Preço deve ser um número válido maior que zero');
      return;
    }

    const tripData: CreateTripDto | UpdateTripDto = {
      name: name.trim(),
      startDate,
      endDate,
      price: priceNumber,
      destinations: destinations.length > 0 ? destinations : undefined,
    };

    onSubmit(tripData);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>
          {trip ? 'Editar Viagem' : 'Nova Viagem'}
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome da Viagem *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Digite o nome da viagem"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data de Início *</Text>
          <TextInput
            style={styles.input}
            value={startDate}
            onChangeText={setStartDate}
            placeholder="2024-01-01"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data de Fim *</Text>
          <TextInput
            style={styles.input}
            value={endDate}
            onChangeText={setEndDate}
            placeholder="2024-01-07"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Preço *</Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="1500.00"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Destinos</Text>
          <View style={styles.destinationInputContainer}>
            <TextInput
              style={[styles.input, styles.destinationInput]}
              value={newDestination}
              onChangeText={setNewDestination}
              placeholder="Digite um destino"
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.addButton} onPress={addDestination}>
              <Text style={styles.addButtonText}>Adicionar</Text>
            </TouchableOpacity>
          </View>

          {destinations.map((destination, index) => (
            <View key={index} style={styles.destinationItem}>
              <Text style={styles.destinationText}>{destination.name}</Text>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeDestination(index)}
              >
                <Text style={styles.removeButtonText}>Remover</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>
              {trip ? 'Atualizar' : 'Criar'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  destinationInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  destinationInput: {
    flex: 1,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  destinationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginTop: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  destinationText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  cancelButton: {
    backgroundColor: '#666',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});