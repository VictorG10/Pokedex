import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    // fetch pokemon
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      const res = await fetch(`https;//pokeapi.co/api/v2/pokemon/?limit=20`);
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching pokemon:", error);
    }
  };
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Pokedex.</Text>
    </View>
  );
}
