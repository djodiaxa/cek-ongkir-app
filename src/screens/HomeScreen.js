import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { getProvinces, getCities, checkOngkir } from '../services/ongkirApi';

export default function HomeScreen() {
  const [provinces, setProvinces] = useState([]);
  const [originCities, setOriginCities] = useState([]);
  const [destCities, setDestCities] = useState([]);
  
  const [selectedOriginProvince, setSelectedOriginProvince] = useState(null);
  const [selectedDestProvince, setSelectedDestProvince] = useState(null);
  const [selectedOriginCity, setSelectedOriginCity] = useState(null);
  const [selectedDestCity, setSelectedDestCity] = useState(null);
  
  const [weight, setWeight] = useState('1000');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('origin-province'); // origin-province, origin-city, dest-province, dest-city, result

  useEffect(() => {
    loadProvinces();
  }, []);

  const loadProvinces = async () => {
    const data = await getProvinces();
    setProvinces(data);
  };

  const handleProvinceSelect = async (province, type) => {
    if (type === 'origin') {
      setSelectedOriginProvince(province);
      const cities = await getCities(province.province_id);
      setOriginCities(cities);
      setStep('origin-city');
    } else {
      setSelectedDestProvince(province);
      const cities = await getCities(province.province_id);
      setDestCities(cities);
      setStep('dest-city');
    }
  };

  const handleCitySelect = (city, type) => {
    if (type === 'origin') {
      setSelectedOriginCity(city);
      setStep('dest-province');
    } else {
      setSelectedDestCity(city);
      handleCheckOngkir(selectedOriginCity.city_id, city.city_id);
    }
  };

  const handleCheckOngkir = async (origin, destination) => {
    setLoading(true);
    setStep('result');
    const data = await checkOngkir(origin, destination, parseInt(weight));
    setResults(data);
    setLoading(false);
  };

  const reset = () => {
    setSelectedOriginProvince(null);
    setSelectedDestProvince(null);
    setSelectedOriginCity(null);
    setSelectedDestCity(null);
    setResults([]);
    setStep('origin-province');
  };

  const renderProvinceList = (type) => (
    <View style={styles.container}>
      <Text style={styles.title}>
        Pilih Provinsi {type === 'origin' ? 'Asal' : 'Tujuan'}
      </Text>
      <FlatList
        data={provinces}
        keyExtractor={(item) => item.province_id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => handleProvinceSelect(item, type)}
          >
            <Text style={styles.listItemText}>{item.province}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  const renderCityList = (cities, type) => (
    <View style={styles.container}>
      <Text style={styles.title}>
        Pilih Kota/Kab {type === 'origin' ? 'Asal' : 'Tujuan'}
      </Text>
      <TouchableOpacity style={styles.backButton} onPress={() => setStep(type === 'origin' ? 'origin-province' : 'dest-province')}>
        <Text style={styles.backButtonText}>← Kembali</Text>
      </TouchableOpacity>
      <FlatList
        data={cities}
        keyExtractor={(item) => item.city_id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => handleCitySelect(item, type)}
          >
            <Text style={styles.listItemText}>{item.city_name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  const renderResults = () => (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Hasil Cek Ongkir</Text>
      <View style={styles.routeInfo}>
        <Text style={styles.routeText}>
          {selectedOriginCity?.city_name} → {selectedDestCity?.city_name}
        </Text>
        <Text style={styles.weightText}>Berat: {weight} gram</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
      ) : (
        <>
          {results.map((courier, idx) => (
            <View key={idx} style={styles.courierCard}>
              <Text style={styles.courierName}>{courier.courier}</Text>
              {courier.services.map((service, sidx) => (
                <View key={sidx} style={styles.serviceRow}>
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceName}>{service.name}</Text>
                    <Text style={styles.serviceEtd}>{service.etd} hari</Text>
                  </View>
                  <Text style={styles.serviceCost}>
                    Rp {service.cost.toLocaleString('id-ID')}
                  </Text>
                </View>
              ))}
            </View>
          ))}

          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetButtonText}>Cek Lagi</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );

  if (step === 'origin-province') return renderProvinceList('origin');
  if (step === 'origin-city') return renderCityList(originCities, 'origin');
  if (step === 'dest-province') return renderProvinceList('dest');
  if (step === 'dest-city') return renderCityList(destCities, 'dest');
  if (step === 'result') return renderResults();

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  listItem: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  listItemText: {
    fontSize: 16,
    color: '#333',
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
  },
  routeInfo: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  routeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  weightText: {
    fontSize: 14,
    color: '#666',
  },
  courierCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  courierName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 12,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  serviceEtd: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  serviceCost: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  loader: {
    marginTop: 32,
  },
  resetButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
