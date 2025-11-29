import React from 'react';
import {
  Modal,
  ActivityIndicator,
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import type { ApprovalProps } from './types';

export const ApprovalView: React.FC<ApprovalProps> = ({
  isVisible,
  onClose,
  onSuccess,
  publicKey,
  modules,
  incomeForm,
}) => {
  // Base URL
  const BASE_URL = 'https://securedwidget.creditchek.africa/';

  // Construct URI
  const getUri = () => {
    const params = new URLSearchParams({
      module: modules.join(','), // backend expects comma-separated module list
      publicKey,
      ...(incomeForm && { incomeForm }), // Only include if defined
      platform: 'mobile', // Good practice to track source
    });
    return `${BASE_URL}?${params.toString()}`;
  };

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      // Log for debugging (remove in final production build or keep behind a prop)
      // console.log('CreditChek SDK Event:', data);

      const eventType = data.event || data.type;

      if (eventType === 'onSuccess' || eventType === 'success') {
        onSuccess(data);
        onClose();
      } else if (eventType === 'onClose' || eventType === 'close') {
        onClose();
      }
    } catch (error) {
      // Ignore non-JSON messages
    }
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet" // Looks better on iOS
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>

        <WebView
          source={{ uri: getUri() }}
          style={styles.webview}
          onMessage={handleMessage}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#000" />
            </View>
          )}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          // Important for Security
          originWhitelist={['*']}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 10,
    alignItems: 'flex-end',
    backgroundColor: '#fafafa',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  closeBtn: {
    padding: 10,
  },
  closeText: {
    color: 'red',
    fontWeight: '600',
    fontSize: 16,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  webview: {
    flex: 1,
  },
});
