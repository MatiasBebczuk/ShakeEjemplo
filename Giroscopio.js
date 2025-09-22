import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet } from "react-native";
import { Gyroscope } from "expo-sensors";

export default function App() {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    // Suscribirse al giroscopio
    const subscription = Gyroscope.addListener(result => {
      setData(result);
    });

    // Frecuencia de actualización (cada 200 ms)
    Gyroscope.setUpdateInterval(200);

    // Limpiar la suscripción cuando el componente se desmonta
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📐 Giroscopio</Text>
      <Text style={styles.value}>Rotación en eje X: {data.x.toFixed(2)} rad/s</Text>
      <Text style={styles.value}>Rotación en eje Y: {data.y.toFixed(2)} rad/s</Text>
      <Text style={styles.value}>Rotación en eje Z: {data.z.toFixed(2)} rad/s</Text>
      <Text style={styles.note}>
        (Mueve el celular: X = inclinar adelante/atrás, Y = inclinar izquierda/derecha, Z = girar como volante)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  value: {
    fontSize: 18,
    marginVertical: 5,
  },
  note: {
    fontSize: 14,
    marginTop: 20,
    color: "gray",
    textAlign: "center",
  },
});
