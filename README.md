## approval-react-native

React Native SDK for integrating the CreditChek Approval widget in your mobile app.

### Installation

Install with your preferred package manager:

```sh
npm install approval-react-native
# or
yarn add approval-react-native
```

Make sure you also have `react-native-webview` and `react-native-safe-area-context` installed in your app (they are declared as peer/regular dependencies in this library).

### Basic Usage

```tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ApprovalView } from 'approval-react-native';

export default function App() {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Approval React Native SDK Test</Text>

      <TouchableOpacity style={styles.btn} onPress={() => setIsVisible(true)}>
        <Text style={styles.btnText}>Verify Me</Text>
      </TouchableOpacity>

      <ApprovalView
        isVisible={isVisible}
        modules={['income', 'credit', 'recova']}
        incomeForm="test"
        publicKey="pk_test_1234567890" // Replace with your real public key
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
```

### `ApprovalView` Props

- **`publicKey`** (`string`, required): Your CreditChek public key.
- **`modules`** (`('income' | 'credit' | 'recova' | 'identity')[]`, required): List of modules to enable in the widget.
- **`incomeForm`** (`string`, required): Identifier/name of the income form to use.
- **`onSuccess`** (`(data: any) => void`, required): Called when the process completes successfully; receives the payload from the widget.
- **`onClose`** (`() => void`, required): Called when the user closes/cancels the widget.
- **`isVisible`** (`boolean`, required): Controls visibility of the modal containing the widget.

### License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
