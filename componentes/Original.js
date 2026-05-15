import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
// RUTA CORREGIDA:
import { db } from '../firebase/firebaseConfig'; 
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

const { width } = Dimensions.get('window');

export default function Original() {
  const [loading, setLoading] = useState(true);
  const [allHeroes, setAllHeroes] = useState([]);
  const [heroA, setHeroA] = useState(null);
  const [heroB, setHeroB] = useState(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const userId = "usuario_pro"; // Puedes cambiarlo luego por auth.currentUser.uid

  useEffect(() => {
    const inicializarJuego = async () => {
      try {
        const res = await fetch("https://raw.githubusercontent.com/akabab/superhero-api/master/api/all.json");
        const data = await res.json();
        setAllHeroes(data);
        
        // Cargar Récord desde Firebase
        const docRef = doc(db, "puntajes", userId);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setHighScore(docSnap.data().record || 0);
        } else {
          await setDoc(docRef, { record: 0 });
        }

        setHeroA(data[Math.floor(Math.random() * data.length)]);
        setHeroB(data[Math.floor(Math.random() * data.length)]);
      } catch (error) {
        console.error("Error al inicializar:", error);
      } finally {
        setLoading(false);
      }
    };
    inicializarJuego();
  }, []);

  const calcularPoderTotal = (stats) => Object.values(stats).reduce((acc, curr) => acc + curr, 0);

  const generarDuelo = () => {
    setHeroA(allHeroes[Math.floor(Math.random() * allHeroes.length)]);
    setHeroB(allHeroes[Math.floor(Math.random() * allHeroes.length)]);
    setReveal(false);
    setFeedback(null);
  };

  const manejarPuntajeFirebase = async (nuevoPuntaje) => {
    if (nuevoPuntaje > highScore) {
      setHighScore(nuevoPuntaje);
      const docRef = doc(db, "puntajes", userId);
      await updateDoc(docRef, { record: nuevoPuntaje });
    }
  };

  const seleccionarGanador = async (elegido, rival) => {
    if (reveal) return;
    setReveal(true);

    const pElegido = calcularPoderTotal(elegido.powerstats);
    const pRival = calcularPoderTotal(rival.powerstats);

    if (pElegido >= pRival) {
      const nuevoScore = score + 1;
      setScore(nuevoScore);
      setFeedback('¡ACERTASTE!');
      await manejarPuntajeFirebase(nuevoScore);
    } else {
      setScore(0);
      setFeedback('¡FALLASTE!');
    }
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#E62429" />
      <Text style={{color: '#fff', marginTop: 10}}>Cargando Arena...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.scoreboard}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>RACHA</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>RÉCORD</Text>
          <Text style={[styles.scoreValue, {color: '#FFD700'}]}>{highScore}</Text>
        </View>
      </View>

      <Text style={styles.pregunta}>¿Quién tiene más poder?</Text>

      <View style={styles.battleField}>
        {/* Héroe A */}
        <TouchableOpacity 
          style={[styles.card, reveal && calcularPoderTotal(heroA.powerstats) >= calcularPoderTotal(heroB.powerstats) && styles.winnerBorder]} 
          onPress={() => seleccionarGanador(heroA, heroB)}
          disabled={reveal}
        >
          <Image source={{ uri: heroA.images.md }} style={styles.image} />
          <Text style={styles.heroName}>{heroA.name}</Text>
          {reveal && <Text style={styles.powerNum}>{calcularPoderTotal(heroA.powerstats)} pts</Text>}
        </TouchableOpacity>

        <Text style={styles.vs}>VS</Text>

        {/* Héroe B */}
        <TouchableOpacity 
          style={[styles.card, reveal && calcularPoderTotal(heroB.powerstats) >= calcularPoderTotal(heroA.powerstats) && styles.winnerBorder]} 
          onPress={() => seleccionarGanador(heroB, heroA)}
          disabled={reveal}
        >
          <Image source={{ uri: heroB.images.md }} style={styles.image} />
          <Text style={styles.heroName}>{heroB.name}</Text>
          {reveal && <Text style={styles.powerNum}>{calcularPoderTotal(heroB.powerstats)} pts</Text>}
        </TouchableOpacity>
      </View>

      {reveal && (
        <View style={styles.footer}>
          <Text style={[styles.feedback, feedback === '¡ACERTASTE!' ? styles.correct : styles.wrong]}>{feedback}</Text>
          <TouchableOpacity style={styles.btnNext} onPress={generarDuelo}>
            <Text style={styles.btnText}>SIGUIENTE RONDA</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', alignItems: 'center', paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F172A' },
  scoreboard: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginBottom: 20 },
  scoreBox: { alignItems: 'center', backgroundColor: '#1E293B', padding: 15, borderRadius: 15, minWidth: 100 },
  scoreLabel: { color: '#94A3B8', fontSize: 12, fontWeight: 'bold' },
  scoreValue: { color: '#fff', fontSize: 24, fontWeight: '900' },
  pregunta: { color: '#fff', fontSize: 18, marginBottom: 30, fontWeight: '500' },
  battleField: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', width: '100%' },
  card: { width: width * 0.42, backgroundColor: '#1E293B', borderRadius: 20, padding: 10, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  winnerBorder: { borderColor: '#4CAF50' },
  image: { width: '100%', height: 180, borderRadius: 15 },
  heroName: { color: '#fff', fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  powerNum: { color: '#FFD700', fontSize: 20, fontWeight: '900', marginTop: 5 },
  vs: { color: '#E62429', fontSize: 22, fontWeight: '900' },
  footer: { marginTop: 40, alignItems: 'center' },
  feedback: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  correct: { color: '#4CAF50' },
  wrong: { color: '#F44336' },
  btnNext: { backgroundColor: '#E62429', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});