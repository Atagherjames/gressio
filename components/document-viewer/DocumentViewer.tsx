import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import Spinner from 'react-native-loading-spinner-overlay';
import { Ionicons } from '@expo/vector-icons';
import AppText from '@/components/ui/AppText';
import COLORS from '@/constants/colors';
import { DocumentViewerProps } from '@/types/document';
import { useDocumentSource } from './useDocumentSource';

export const DocumentViewer: React.FC<DocumentViewerProps> = ({
  uri,
  title,
  extension,
  style,
  onLoadStart,
  onLoadEnd,
  onError,
}) => {
  const { source, loading: prepLoading, error: prepError, retry } = useDocumentSource(uri, extension);
  const [webViewLoading, setWebViewLoading] = useState(true);

  const isLoading = prepLoading || webViewLoading;

  if (prepError) {
    return (
      <View style={[styles.centerContainer, style]}>
        <Ionicons name="alert-circle-outline" size={48} color={COLORS.red || '#EF4444'} />
        <AppText style={styles.errorTitle}>Could not load document</AppText>
        <AppText style={styles.errorMessage}>{prepError}</AppText>
        <TouchableOpacity style={styles.retryButton} onPress={retry}>
          <AppText style={styles.retryText}>Retry</AppText>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {/* Gressio standard overlay loading spinner */}
      <Spinner
        visible={isLoading}
        color={COLORS.primary}
        textContent="Opening document..."
        textStyle={styles.spinnerText}
      />

      {source && (
        <WebView
          source={source}
          style={styles.webView}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          scalesPageToFit
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          onLoadStart={() => {
            setWebViewLoading(true);
            onLoadStart?.();
          }}
          onLoadEnd={() => {
            setWebViewLoading(false);
            onLoadEnd?.();
          }}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            setWebViewLoading(false);
            onError?.(nativeEvent.description);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D2A3E',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  spinnerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F8F7FA',
  },
  errorTitle: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
  },
  errorMessage: {
    marginTop: 6,
    fontSize: 13,
    color: '#8A849F',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
