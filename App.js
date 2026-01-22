import React, { useState } from "react";
import { StyleSheet, Text, View, Button, TextInput, FlatList } from 'react-native';

export default function App() {

  const [lisaa, setLisaa] = useState('');
  const [ostoslista, setOstoslista] = useState([]);

  const handleAdd = () => {
    const uusiArvo = [...ostoslista, lisaa]
    setOstoslista (uusiArvo);
    setLisaa("");
  };

  const handleClear = () => {
    setOstoslista ("");
    setLisaa("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Mitä tarvitaan?"
        value={lisaa}
        onChangeText={setLisaa}
      />
      <View style={styles.buttonContainer}>
        <Button title="LISÄÄ" onPress={handleAdd} />
        <Button title="TYHJENNÄ" onPress={handleClear} />
      </View>
      <Text style={styles.otsikko}>Ostoslista</Text>
      <View>
        <FlatList data={ostoslista} renderItem={({item})=> <Text style={styles.ostoslista}>{item}</Text>}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 180,
    padding: 20,
  },

  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    textAlign: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "50%",
    marginTop: 40,
    marginBottom: 20,
  },

  otsikko: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0000ff",
    marginTop: 10,
    paddingBottom: 10,
  },

  ostoslista: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 0,
  },

});