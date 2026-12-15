import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Tecnico Salesiano</Text>
      <Text> Bienvenidos </Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'estas en tus cursos o materia')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas de cada dia')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}