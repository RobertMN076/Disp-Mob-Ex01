import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#EAF4FA', 
    borderWidth: 2.5,
    borderColor: '#2B83B8', 
    borderRadius: 16, 
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: 'center', 
  },
  headerTextMain: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5B8E', 
    textAlign: 'center',
  },
  headerTextSub: {
    fontSize: 13,
    color: '#1B5B8E',
    textAlign: 'center',
    marginBottom: 25,
  },
  photoContainer: {
    width: 140,
    height: 140,
    backgroundColor: '#D0D5D9', 
    borderRadius: 12,
    marginBottom: 30,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  infoContainer: {
    width: '100%', 
    alignItems: 'flex-start',
  },
  infoBlock: {
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    color: '#5B7A99', 
    fontWeight: '600',
    marginBottom: 2,
  },
  value: {
    fontSize: 17,
    color: '#1F2937', 
    fontWeight: 'bold',
  },
});