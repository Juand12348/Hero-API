import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig'; // Ruta corregida
import { useNavigation } from '@react-navigation/native';

export default function Registro() {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [fecha, setFecha] = useState('');
    const [telefono, setTelefono] = useState('');
    const navigation = useNavigation();

    const handleRegistro = async () => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, correo, contrasena);
            const user = userCredential.user;
            await setDoc(doc(db, 'usuarios', user.uid), {
                uid: user.uid,
                nombre,
                correo,
                fecha,
                telefono,
                ganados: 0,
                perdidos: 0
            });
            Alert.alert('Éxito', 'Usuario registrado correctamente');
            navigation.navigate('Login');
        } catch (error) {
            Alert.alert('Error al registrarse', error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Registro</Text>
            <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={styles.input} />
            <TextInput placeholder="Correo" value={correo} onChangeText={setCorreo} style={styles.input} />
            <TextInput placeholder="Contraseña" value={contrasena} onChangeText={setContrasena} secureTextEntry style={styles.input} />
            <TextInput placeholder="Fecha de nacimiento" value={fecha} onChangeText={setFecha} style={styles.input} />
            <TextInput placeholder="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" style={styles.input} />
            <Button title="Registrarse" onPress={handleRegistro} />
            <View style={{ marginTop: 10 }}>
                <Button title="¿Ya tienes cuenta? Inicia sesión" onPress={() => navigation.navigate('Login')} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        padding: 25,
        backgroundColor: '#0F172A' // Fondo oscuro consistente
    },
    titulo: { 
        fontSize: 32, 
        fontWeight: '900', 
        marginBottom: 30, 
        textAlign: 'center',
        color: '#FFF',
        textTransform: 'uppercase',
        letterSpacing: 2,
        textShadowColor: 'rgba(230, 36, 41, 0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10
    },
    input: { 
        backgroundColor: '#1E293B', // Gris azulado de las tarjetas
        borderWidth: 1, 
        borderColor: '#334155', 
        padding: 14, 
        marginBottom: 12, 
        borderRadius: 12,
        color: '#FFF', // Texto blanco al escribir
        fontSize: 15,
        // Sombra suave
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3
    },
});