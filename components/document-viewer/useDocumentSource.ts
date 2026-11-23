import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import { DocumentType, DocumentSource, UseDocumentSourceResult } from '@/types/document';

/**
 * Determine the general category of document
 */
export function getDocumentType(extOrUri: string): DocumentType {
  const clean = (extOrUri || '').split('?')[0].split('#')[0].toLowerCase();
  const ext = clean.includes('.') ? clean.split('.').pop() || '' : clean;

  if (ext === 'pdf') return 'pdf';
  if (['doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx'].includes(ext)) return 'doc';
  if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'].includes(ext)) return 'image';
  if (['txt', 'csv', 'log', 'json', 'md'].includes(ext)) return 'text';
  return 'unknown';
}

/**
 * Build offline-capable PDF.js HTML renderer for Android local files
 */
function buildPdfJsHtml(base64Data: string): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=4.0, user-scalable=yes" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 12px 8px;
            background-color: #2D2A3E;
            display: flex;
            flex-direction: column;
            align-items: center;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          }
          #pdf-container {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
          }
          canvas {
            max-width: 100%;
            height: auto !important;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
            background: #ffffff;
          }
          .status {
            color: #ffffff;
            font-size: 14px;
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div id="status" class="status">Loading document...</div>
        <div id="pdf-container"></div>
        <script>
          const statusEl = document.getElementById('status');
          const container = document.getElementById('pdf-container');

          try {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const rawData = atob("${base64Data}");
            const uint8Array = new Uint8Array(rawData.length);
            for (let i = 0; i < rawData.length; i++) {
              uint8Array[i] = rawData.charCodeAt(i);
            }

            pdfjsLib.getDocument({ data: uint8Array }).promise.then(async (pdf) => {
              statusEl.style.display = 'none';
              const scale = window.devicePixelRatio > 1 ? 1.8 : 1.4;

              for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const viewport = page.getViewport({ scale });
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                canvas.height = viewport.height;
                canvas.width = viewport.width;
                container.appendChild(canvas);

                await page.render({ canvasContext: context, viewport }).promise;
              }
            }).catch(err => {
              statusEl.innerText = 'Unable to render PDF: ' + err.message;
            });
          } catch (e) {
            statusEl.innerText = 'Error initializing viewer: ' + e.message;
          }
        </script>
      </body>
    </html>
  `;
}

/**
 * Build image viewer HTML
 */
function buildImageHtml(uri: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=4.0, user-scalable=yes" />
        <style>
          body {
            margin: 0;
            padding: 0;
            background: #1E1B2E;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
          }
          img {
            max-width: 100%;
            height: auto;
            object-fit: contain;
          }
        </style>
      </head>
      <body>
        <img src="${uri}" alt="Document Preview" />
      </body>
    </html>
  `;
}

/**
 * Custom hook to prepare webview source for local/remote documents
 */
export function useDocumentSource(uri: string, extension?: string): UseDocumentSourceResult {
  const [source, setSource] = useState<DocumentSource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const docType = getDocumentType(extension || uri);
  const isRemote = uri?.startsWith('http://') || uri?.startsWith('https://');

  const loadSource = useCallback(async () => {
    if (!uri) {
      setError('Document URI is missing');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. iOS: WKWebView natively handles PDF, DOCX, XLSX, PPTX, Images, and TXT directly!
      if (Platform.OS === 'ios') {
        setSource({ uri });
        setLoading(false);
        return;
      }

      // 2. Android: Image handling
      if (docType === 'image') {
        setSource({ html: buildImageHtml(uri) });
        setLoading(false);
        return;
      }

      // 3. Android: Local PDF file handling (offline)
      if (!isRemote && docType === 'pdf') {
        const base64 = await FileSystem.readAsStringAsync(uri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setSource({ html: buildPdfJsHtml(base64) });
        setLoading(false);
        return;
      }

      // 4. Android: Remote documents (PDF or Office) via Google Docs Viewer
      if (isRemote) {
        setSource({
          uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(uri)}`,
        });
        setLoading(false);
        return;
      }

      // 5. Fallback for other local files (text/html)
      setSource({ uri });
      setLoading(false);
    } catch (err: any) {
      console.error('[DocumentViewer] Failed to prepare document source:', err);
      setError(err?.message || 'Failed to open document');
      setLoading(false);
    }
  }, [uri, extension, docType, isRemote]);

  useEffect(() => {
    loadSource();
  }, [loadSource]);

  return {
    source,
    loading,
    error,
    docType,
    retry: loadSource,
  };
}
