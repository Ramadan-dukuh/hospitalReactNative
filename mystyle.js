import { StyleSheet } from 'react-native';
export const style = StyleSheet.create({
  viewWrapper: { flex: 1, paddingTop: 100 },
  viewForm: { flex: 2, padding: 10 },
  viewdata: { flex: 4 },
  textInput: {
    padding: 10,
    fointSize: 15,
    borderRadius: 15,
    borderWidth: 1,
    marginBottom: 10,
    backgroundColor: '#dedede',
  },
  viewList: {
    flexDirection: 'row',
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#dedede',
  },
  textListKode: {
    flex: 3,
    fontSize: 20,
    fontWeight: 'bold',
  },
  textListEdit: {
    color: 'blue',
    marginRight: 20,
  },
  textListDelete: {
    color: 'red',
  },
});
