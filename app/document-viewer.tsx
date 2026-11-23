import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DocumentHeader, DocumentViewer } from '@/components/document-viewer';
import COLORS from '@/constants/colors';

export default function DocumentViewerRoute() {
  const params = useLocalSearchParams<{
    uri: string;
    title?: string;
    extension?: string;
    from?: string;
  }>();

  const decodedUri = params.uri ? decodeURIComponent(params.uri) : '';
  const decodedTitle = params.title ? decodeURIComponent(params.title) : 'Document';
  const extension = params.extension || decodedUri.split('.').pop() || 'pdf';

  const handleBack = () => {
    if (params.from) {
      router.navigate(params.from as any);
    } else {
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <DocumentHeader
        title={decodedTitle}
        extension={extension}
        uri={decodedUri}
        onBack={handleBack}
      />
      <View style={styles.viewerContainer}>
        <DocumentViewer
          uri={decodedUri}
          title={decodedTitle}
          extension={extension}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  viewerContainer: {
    flex: 1,
    backgroundColor: COLORS.darkSlate,
  },
});
