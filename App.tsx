import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text> Jorge Campoverde </Text>
      <Text>Menú de tu agenda</Text>
      <Button title="mis clases"
        onPress={() => Alert.alert('Cursos', 'estas en tus cursos o materia')} />
      <Button title="Mis actividades"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas de cada dia')} />
      <Button title="Mis recordatorios"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}