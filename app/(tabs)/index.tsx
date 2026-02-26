import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Index</Text>
      <Link href="/tela01">Abre Tela 01</Link>
      <Link href="admi/login">Abre Admin</Link>

    </View>
  );
}


