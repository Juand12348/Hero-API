import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Perfil() {
    const [nombre, setNombre] = useState('');
    const [fecha, setFecha] = useState('');
    const [telefono, setTelefono] = useState('');
    const [cargando, setCargando] = useState(true);
    const uid = auth.currentUser?.uid;

    useEffect(() => {
        if (!uid) return;
        const traerDatos = async () => {
            try {
                const docRef = doc(db, 'usuarios', uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setNombre(data.nombre || '');
                    setFecha(data.fecha || '');
                    setTelefono(data.telefono || '');
                }
            } catch (error) {
                Alert.alert('Error', 'No se pudieron cargar los datos');
            } finally {
                setCargando(false);
            }
        };
        traerDatos();
    }, [uid]);

    const actualizarDatos = async () => {
        try {
            const docRef = doc(db, 'usuarios', uid);
            await updateDoc(docRef, {
                nombre,
                fecha,
                telefono,
            });
            Alert.alert('¡Éxito!', 'Identidad actualizada correctamente');
        } catch (error) {
            Alert.alert('Error', 'No se pudo actualizar el perfil');
        }
    };

    if (cargando) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#E62429" />
            </View>
        );
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
            style={styles.contenedor}
        >
            <View style={styles.header}>
                <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>{nombre ? nombre.charAt(0).toUpperCase() : '?'}</Text>
                </View>
                <Text style={styles.titulo}>PERFIL DE <Text style={styles.tituloBold}>HÉROE</Text></Text>
                <Text style={styles.emailText}>{auth.currentUser?.email}</Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Nombre de Agente / Alias</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Tu nombre aquí"
                        placeholderTextColor="#64748b"
                        value={nombre}
                        onChangeText={setNombre}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Fecha de Nacimiento</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor="#64748b"
                        value={fecha}
                        onChangeText={setFecha}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Canal de Comunicación (Tel)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Tu teléfono"
                        placeholderTextColor="#64748b"
                        value={telefono}
                        onChangeText={setTelefono}
                        keyboardType="phone-pad"
                    />
                </View>

                <TouchableOpacity style={styles.btnGuardar} onPress={actualizarDatos}>
                    <Text style={styles.btnText}>ACTUALIZAR DATOS</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#0F172A',
        padding: 25,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F172A',
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 30,
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E62429',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 4,
        borderColor: '#1E293B',
    },
    avatarText: {
        color: '#FFF',
        fontSize: 40,
        fontWeight: 'bold',
    },
    titulo: {
        fontSize: 22,
        color: '#FFF',
        letterSpacing: 1,
    },
    tituloBold: {
        fontWeight: '900',
        color: '#E62429',
    },
    emailText: {
        color: '#64748B',
        marginTop: 5,
        fontSize: 14,
    },
    form: {
        backgroundColor: '#1E293B',
        padding: 20,
        borderRadius: 20,
        elevation: 5,
    },
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        color: '#94A3B8',
        fontSize: 12,
        marginBottom: 5,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    input: {
        backgroundColor: '#0F172A',
        color: '#FFF',
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#334155',
    },
    btnGuardar: {
        backgroundColor: '#E62429',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    btnText: {
        color: '#FFF',
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});