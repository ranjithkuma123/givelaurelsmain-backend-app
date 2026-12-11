package com.givelaurelsfoundation.gtst;

import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.URLUtil;
import android.webkit.WebView;
import android.widget.Toast;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.addJavascriptInterface(new BlobDownloadBridge(), "GLFDownloader");
            webView.setDownloadListener(new DownloadListener() {
                @Override
                public void onDownloadStart(String url, String userAgent, String contentDisposition, String mimeType, long contentLength) {
                    if (url == null) return;
                    String fileName = URLUtil.guessFileName(url, contentDisposition, mimeType);
                    if (url.startsWith("blob:") || url.startsWith("data:") || url.startsWith("https://www.givelaurelsfoundation.com/")) {
                        String safeUrl = JSONObject.quote(url);
                        String safeMime = JSONObject.quote(mimeType != null ? mimeType : "application/octet-stream");
                        String safeName = JSONObject.quote(fileName);
                        String js =
                            "(function(){" +
                            "fetch(" + safeUrl + ").then(function(r){return r.blob();}).then(function(b){" +
                            "var fr=new FileReader();" +
                            "fr.onloadend=function(){window.GLFDownloader.saveBase64(fr.result," + safeMime + "," + safeName + ");};" +
                            "fr.readAsDataURL(b);" +
                            "}).catch(function(){window.GLFDownloader.fallbackDownload(" + safeUrl + "," + safeMime + "," + safeName + ");});" +
                            "})();";
                        webView.evaluateJavascript(js, null);
                    } else {
                        enqueueSystemDownload(url, mimeType, fileName);
                    }
                }
            });
        }
    }

    private void enqueueSystemDownload(String url, String mimeType, String fileName) {
        try {
            DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
            if (mimeType != null && !mimeType.isEmpty()) {
                request.setMimeType(mimeType);
            }
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, sanitizeFileName(fileName));
            DownloadManager dm = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
            if (dm != null) {
                dm.enqueue(request);
                runOnUiThread(() -> Toast.makeText(this, "Downloading " + sanitizeFileName(fileName), Toast.LENGTH_SHORT).show());
            }
        } catch (Exception e) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            } catch (ActivityNotFoundException ignored) {}
        }
    }

    private static String sanitizeFileName(String name) {
        if (name == null || name.trim().isEmpty()) return "download.pdf";
        return name.replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private class BlobDownloadBridge {
        @JavascriptInterface
        public void fallbackDownload(String url, String mimeType, String fileName) {
            enqueueSystemDownload(url, mimeType, fileName);
        }

        @JavascriptInterface
        public void saveBase64(String dataUrl, String mimeType, String fileName) {
            if (dataUrl == null) return;
            try {
                int commaIdx = dataUrl.indexOf(',');
                String base64Part = commaIdx >= 0 ? dataUrl.substring(commaIdx + 1) : dataUrl;
                byte[] bytes = Base64.decode(base64Part, Base64.DEFAULT);
                String safeName = sanitizeFileName(fileName);
                String resolvedMime = (mimeType == null || mimeType.isEmpty() || "application/octet-stream".equals(mimeType))
                    ? (safeName.endsWith(".pdf") ? "application/pdf" : (safeName.endsWith(".html") ? "text/html" : "application/octet-stream"))
                    : mimeType;

                Uri savedUri = null;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, resolvedMime);
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri != null) {
                        try (OutputStream os = resolver.openOutputStream(uri)) {
                            if (os != null) os.write(bytes);
                        }
                        savedUri = uri;
                    }
                } else {
                    File dir = new File(getCacheDir(), "downloads");
                    if (!dir.exists()) dir.mkdirs();
                    File outFile = new File(dir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(bytes);
                    }
                    savedUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", outFile);
                }

                final Uri viewUri = savedUri;
                runOnUiThread(() -> {
                    Toast.makeText(MainActivity.this, "Saved: " + safeName, Toast.LENGTH_LONG).show();
                    if (viewUri != null) {
                        try {
                            Intent viewIntent = new Intent(Intent.ACTION_VIEW);
                            viewIntent.setDataAndType(viewUri, resolvedMime);
                            viewIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                            startActivity(viewIntent);
                        } catch (ActivityNotFoundException ignored) {}
                    }
                });
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "Could not save file.", Toast.LENGTH_SHORT).show());
            }
        }
    }
}
