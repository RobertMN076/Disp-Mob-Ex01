import React from 'react';
import { Text, View, Image, SafeAreaView, StatusBar } from 'react-native';
import { styles } from './styles';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <View style={styles.card}>
        <Text style={styles.headerTextMain}>REPÚBLICA FEDERATIVA DO BRASIL</Text>
        <Text style={styles.headerTextSub}>IDENTIDADE VIRTUAL</Text>

        <View style={styles.photoContainer}>
          <Image
            source={require('./assets/perfil.png')}
            style={styles.photo}
          />
        </View>

        
        <View style={styles.infoContainer}>
          
          <View style={styles.infoBlock}>
            <Text style={styles.label}>Nome</Text>
            <Text style={styles.value}>GIULIO ROBERT</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.label}>CPF</Text>
            <Text style={styles.value}>490.775.385-88</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.label}>Data de Nascimento</Text>
            <Text style={styles.value}>22/02/2002</Text>
          </View>

        </View>
      </View>
      
    </SafeAreaView>
  );
}