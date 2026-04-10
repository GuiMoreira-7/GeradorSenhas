import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {styles} from './RodapeStyle';

export default function rodape() {
  return (
    <View style={styles.container}>
      <Text>Rodapé</Text>
      <StatusBar style="auto" />
    </View>
  );
}
