import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig'; // Ruta corregida según tu indicación
import { useNavigation } from '@react-navigation/native';

export default function Login() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const navigation = useNavigation();

    const handleLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, correo, contrasena);
        } catch (error) {
            Alert.alert('Error al iniciar sesión', error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Iniciar Sesión</Text>
            <TextInput
                placeholder="Correo electrónico"
                value={correo}
                onChangeText={setCorreo}
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <TextInput
                placeholder="Contraseña"
                value={contrasena}
                onChangeText={setContrasena}
                style={styles.input}
                secureTextEntry
            />
            <Button title="Ingresar" onPress={handleLogin} />
            <View style={{ marginTop: 10 }}>
                <Button title="¿No tienes cuenta? Regístrate" onPress={() => navigation.navigate('Registro')} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        padding: 25,
        backgroundColor: '#0F172A' // Fondo azul oscuro profundo consistente con Home
    },
    titulo: { 
        fontSize: 32, 
        fontWeight: '900', 
        marginBottom: 40, 
        textAlign: 'center',
        color: '#FFF',
        textTransform: 'uppercase',
        letterSpacing: 2,
        textShadowColor: 'rgba(230, 36, 41, 0.5)', // Brillo sutil rojo
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10
    },
    input: { 
        backgroundColor: '#1E293B', // Color de tarjeta del Home
        borderWidth: 1, 
        borderColor: '#334155', 
        padding: 15, 
        marginBottom: 20, 
        borderRadius: 12,
        color: '#FFF', // Texto blanco al escribir
        fontSize: 16,
        // Sombra suave para los inputs
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3
    },
});