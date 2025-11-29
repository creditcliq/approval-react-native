import * as React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { ApprovalView } from 'approval-react-native';
export default function App() {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <View style={styles.container}>
      <Text>Hello world</Text>
      <Text style={styles.title}>Approval React Native SDK Test</Text>
      <TouchableOpacity style={styles.btn} onPress={() => setIsVisible(true)}>
        <Text style={styles.btnText}>Verify Me</Text>
      </TouchableOpacity>
      <ApprovalView
        isVisible={isVisible}
        modules={['income', 'credit', 'recova']}
        // incomeForm="test"
        publicKey="pk_test_1234567890" // Use your real Key
        onClose={() => {
          console.log('Closed');
          setIsVisible(false);
        }}
        onSuccess={(data) => {
          console.log('Success:', data);
          setIsVisible(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  btn: {
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
