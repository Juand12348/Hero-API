import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator } from 'react-native';

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const res = await fetch("https://raw.githubusercontent.com/akabab/superhero-api/master/api/all.json");
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Error cargando héroes:", error);
      } finally {
        setLoading(false);
      }
    };
    obtenerDatos();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando Héroes...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.tituloApp}>Directorio de Superhéroes</Text>
      <View style={styles.lista}>
        {data.map((item) => (
          <View key={item.id} style={styles.item}>
            <Image
              source={{ uri: item.images.sm }}
              style={styles.imagen}
            />
            <Text style={styles.nombre}>{item.name}</Text>
            <Text style={styles.editorial}>{item.biography.publisher}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0F172A' // Fondo azul oscuro profundo
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#0F172A' 
  },
  tituloApp: { 
    fontSize: 28, 
    fontWeight: '900', 
    textAlign: 'center', 
    marginVertical: 30, 
    color: '#E62429', // Rojo Marvel/Hero
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
  lista: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-evenly', 
    padding: 10 
  },
  item: { 
    backgroundColor: '#1E293B', // Azul pizarra oscuro para las tarjetas
    width: '45%', 
    padding: 15, 
    alignItems: 'center', 
    marginBottom: 20, 
    borderRadius: 20, 
    // Sombra para Android
    elevation: 8,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: '#334155'
  },
  nombre: { 
    fontWeight: '900', 
    fontSize: 16, 
    marginTop: 12, 
    textAlign: 'center', 
    color: '#F8FAFC' // Blanco casi puro
  },
  editorial: { 
    fontSize: 11, 
    color: '#94A3B8', // Gris azulado
    fontWeight: '600',
    marginTop: 4,
    textTransform: 'uppercase'
  },
  imagen: { 
    width: 110, 
    height: 110, 
    borderRadius: 55, 
    backgroundColor: '#0F172A',
    borderWidth: 3,
    borderColor: '#E62429' // Bordes rojos en las fotos
  },
});