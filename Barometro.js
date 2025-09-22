import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet } from "react-native";
import { Barometer } from "expo-sensors";

export default function App() {
  const [data, setData] = useState({
    pressure: 0,
    relativeAltitude: 0,
  });

  useEffect(() => {
    // Suscripción al barómetro
    const subscription = Barometer.addListener(result => {
      setData(result);
    });

    // Limpiar la suscripción cuando se desmonta el componente
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌡️ Barómetro</Text>
      <Text style={styles.value}>
        Presión atmosférica: {data.pressure.toFixed(2)} hPa
      </Text>
      <Text style={styles.value}>
        Altitud relativa: {data.relativeAltitude.toFixed(2)} m
      </Text>
      <Text style={styles.note}>
        (La altitud cambia si subís/bajás escaleras o pisos)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eef6f9",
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

// App.js
// import React, { useState, useEffect } from "react";
// import { StyleSheet, Text, View } from "react-native";
// import { Accelerometer } from "expo-sensors";

// export default function App() {
//   // Estado para almacenar puntos y detección
//   const [score, setScore] = useState(0);
//   const [shakeDetected, setShakeDetected] = useState(false);

//   useEffect(() => {
//     // Configuramos frecuencia de lectura (100ms = 10 veces por segundo)
//     Accelerometer.setUpdateInterval(100);

//     const subscription = Accelerometer.addListener(({ x, y, z }) => {
//       // Magnitud del vector (pitágoras en 3D)
//       const magnitude = Math.sqrt(x * x + y * y + z * z);

//       // Umbral para detectar "shake" fuerte
//       if (magnitude > 1.5) {
//         if (!shakeDetected) {
//           setShakeDetected(true);
//           setScore((prev) => prev + 1); // sumar punto

//           // Reseteamos el estado después de 500ms
//           setTimeout(() => setShakeDetected(false), 500);
//         }
//       }
//     });

//     // Limpieza del listener al desmontar
//     return () => subscription && subscription.remove();
//   }, [shakeDetected]);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🎮 Detector de Sacudidas</Text>
//       <Text style={styles.text}>Agitá fuerte el teléfono para ganar puntos.</Text>
//       <Text style={styles.score}>Puntos: {score}</Text>
//       {shakeDetected && <Text style={styles.detected}>🔥 ¡Sacudida detectada!</Text>}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#fefefe",
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
//   text: {
//     fontSize: 16,
//     textAlign: "center",
//   },
//   score: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginTop: 30,
//     color: "#0077cc",
//   },
//   detected: {
//     marginTop: 20,
//     fontSize: 18,
//     color: "red",
//     fontWeight: "bold",
//   },
// });
