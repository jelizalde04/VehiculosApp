import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import {
  useFonts,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from "@expo-google-fonts/nunito";
import { Kalam_700Bold } from "@expo-google-fonts/kalam";
import {
  CarIcon,
  TrashIcon,
  HomeIcon,
  RouteIcon,
  UserIcon,
  TarjetIcon,
  BackIcon,
  GasStationIcon,
} from "./components/Icons";

export default function App() {
  let [fontsLoaded] = useFonts({
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Kalam_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      {/* Fondo */}
      <Image
        source={require("./assets/images/fondo-light.png")}
        style={styles.background}
        resizeMode="cover"
      />

      {/* Logo superior izquierdo - Gasolinera */}
      <View style={styles.logoTop}>
        <GasStationIcon width={36} height={36} />
      </View>

      {/* Botón back circular */}
      <TouchableOpacity style={styles.backCircle}>
        <BackIcon width={32} height={32} color="#F0F0F1" />
      </TouchableOpacity>

      {/* Título */}
      <Text style={styles.title}>MIS VEHICULOS</Text>

      {/* Vehículo 1 */}
      <View style={styles.row1}>
        <CarIcon width={32} height={32} color="#000000" />
        <View style={styles.plateBox}>
          <Text style={styles.plateText}>PBK-7832</Text>
        </View>
        <TrashIcon width={28} height={28} color="#000000" />
      </View>
      <Text style={styles.info1}>🛻 Toyota Fortuner 🔋 Estado: Al dia</Text>

      {/* Vehículo 2 */}
      <View style={styles.row2}>
        <CarIcon width={32} height={32} color="#000000" />
        <View style={styles.plateBox}>
          <Text style={styles.plateText}>TBF-8042</Text>
        </View>
        <TrashIcon width={28} height={28} color="#000000" />
      </View>
      <Text style={styles.info2}>
        🛻 Chevrolet Sail ⚠️ Estado: Prox. Mantenimiento
      </Text>

      {/* Botón Agregar */}
      <TouchableOpacity style={styles.addBtn}>
        <Text style={styles.addBtnText}>Agregar Vehículo</Text>
      </TouchableOpacity>

      {/* Bottom nav */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomLeft}>
          <HomeIcon width={32} height={32} color="#000000" />
          <RouteIcon width={32} height={32} color="#000000" />
          <TarjetIcon width={32} height={32} color="#000000" />
          <UserIcon width={32} height={32} color="#000000" />
        </View>
        <View style={styles.bottomRight}>
          <CarIcon width={36} height={36} color="#080808" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#E6E6E6",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  background: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
  },
  logoTop: {
    position: "absolute",
    top: 24,
    left: 20,
    width: 36,
    height: 36,
  },
  backCircle: {
    position: "absolute",
    top: 34,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(240,240,241,0.75)",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    position: "absolute",
    top: 115,
    alignSelf: "center",
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 16,
    fontWeight: "800",
    color: "#2C2C2C",
    letterSpacing: 0.5,
  },
  row1: {
    position: "absolute",
    top: 185,
    left: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  row2: {
    position: "absolute",
    top: 285,
    left: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  plateBox: {
    width: 130,
    height: 44,
    borderWidth: 1.5,
    borderColor: "#020202",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 14,
  },
  plateText: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 16,
    color: "#000000",
    letterSpacing: -0.8,
  },
  info1: {
    position: "absolute",
    top: 250,
    left: 60,
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 14,
    color: "#3A3A3A",
  },
  info2: {
    position: "absolute",
    top: 350,
    left: 60,
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 14,
    color: "#3A3A3A",
  },
  addBtn: {
    position: "absolute",
    top: 658,
    alignSelf: "center",
    backgroundColor: "#C84B0B",
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F0F0F1",
  },
  addBtnText: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: -0.8,
  },
  bottomBar: {
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bottomLeft: {
    width: 250,
    height: 61,
    backgroundColor: "rgba(217,217,217,0.92)",
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 12,
  },
  bottomRight: {
    width: 60,
    height: 61,
    backgroundColor: "rgba(217,217,217,0.92)",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
