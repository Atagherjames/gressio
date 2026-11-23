import { StyleProp, ViewStyle } from 'react-native';

export type DocumentType = 'pdf' | 'doc' | 'image' | 'text' | 'unknown';

export type DocumentSource = { uri: string } | { html: string };

export interface DocumentViewerProps {
  uri: string;
  title?: string;
  extension?: string;
  style?: StyleProp<ViewStyle>;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: (error: string) => void;
}

export interface DocumentHeaderProps {
  title?: string;
  extension?: string;
  uri?: string;
  onBack: () => void;
}

export interface UseDocumentSourceResult {
  source: DocumentSource | null;
  loading: boolean;
  error: string | null;
  docType: DocumentType;
  retry: () => void;
}
