package io.github.cfinz.shopcompanion;

import android.annotation.SuppressLint;
import android.app.UiModeManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.FileProvider;

import java.io.File;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import androidx.appcompat.app.AppCompatActivity;
import androidx.webkit.WebViewAssetLoader;

/** Shows the bundled 944 Shop Companion web app. Everything loads from the APK, so it works offline. */
public class MainActivity extends AppCompatActivity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private boolean isTv;

    // "Add photo" and "Choose backup file": the page's <input type=file> lands here
    private ValueCallback<Uri[]> pendingChooser;
    private File pendingCapture;
    private final ActivityResultLauncher<Intent> chooser = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), result -> {
                Uri[] uris = null;
                Intent data = result.getData();
                if (result.getResultCode() == RESULT_OK) {
                    if (data != null && data.getClipData() != null) {
                        int n = data.getClipData().getItemCount();
                        uris = new Uri[n];
                        for (int i = 0; i < n; i++) uris[i] = data.getClipData().getItemAt(i).getUri();
                    } else if (data != null && data.getData() != null) {
                        uris = new Uri[]{data.getData()};
                    } else if (pendingCapture != null && pendingCapture.length() > 0) {
                        uris = new Uri[]{FileProvider.getUriForFile(this, getPackageName() + ".files", pendingCapture)};
                    }
                }
                if (pendingChooser != null) pendingChooser.onReceiveValue(uris);
                pendingChooser = null;
            });

    // "Save backup file": the user picks where the file goes
    private String pendingSave;
    private WebView printView; // kept alive until the next print job
    private void writePending(Uri uri) {
        boolean ok = false;
        if (uri != null && pendingSave != null) {
            try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                if (out != null) { out.write(pendingSave.getBytes(StandardCharsets.UTF_8)); ok = true; }
            } catch (Exception ignored) { }
        }
        pendingSave = null;
        web.evaluateJavascript("window.__shopSaved&&window.__shopSaved(" + ok + ")", null);
    }
    private final ActivityResultLauncher<String> saver = registerForActivityResult(
            new ActivityResultContracts.CreateDocument("application/json"), this::writePending);
    private final ActivityResultLauncher<String> htmlSaver = registerForActivityResult(
            new ActivityResultContracts.CreateDocument("text/html"), this::writePending);

    /** Small bridge the web app uses for things a WebView can't do on its own. */
    public class Bridge {
        @JavascriptInterface
        public void keepScreenOn(final boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String text) {
            runOnUiThread(() -> {
                pendingSave = text;
                try { if (mime != null && mime.startsWith("text/html")) htmlSaver.launch(name); else saver.launch(name); }
                catch (ActivityNotFoundException e) {
                    pendingSave = null;
                    web.evaluateJavascript("window.__shopSaved&&window.__shopSaved(false)", null);
                }
            });
        }

        /** Label images for the label maker's own app: write them to the cache and open the share sheet. */
        @JavascriptInterface
        public void shareImages(final String json) {
            runOnUiThread(() -> {
                try {
                    org.json.JSONArray arr = new org.json.JSONArray(json);
                    File dir = new File(getCacheDir(), "labels");
                    if (dir.exists()) { File[] old = dir.listFiles(); if (old != null) for (File f : old) f.delete(); }
                    dir.mkdirs();
                    java.util.ArrayList<Uri> uris = new java.util.ArrayList<>();
                    for (int i = 0; i < arr.length(); i++) {
                        org.json.JSONObject o = arr.getJSONObject(i);
                        String name = o.optString("name", "label-" + i + ".png").replaceAll("[^A-Za-z0-9._-]", "_");
                        File f = new File(dir, name);
                        try (OutputStream out = new java.io.FileOutputStream(f)) { out.write(android.util.Base64.decode(o.getString("data"), android.util.Base64.DEFAULT)); }
                        uris.add(FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f));
                    }
                    if (uris.isEmpty()) return;
                    Intent send = new Intent(uris.size() == 1 ? Intent.ACTION_SEND : Intent.ACTION_SEND_MULTIPLE);
                    send.setType("image/png");
                    if (uris.size() == 1) send.putExtra(Intent.EXTRA_STREAM, uris.get(0)); else send.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(send, "Send labels to"));
                } catch (Exception e) {
                    web.evaluateJavascript("window.__shopSaved&&window.__shopSaved(false)", null);
                }
            });
        }

        /** Print a page of HTML (the build report). The system dialog also offers "Save as PDF". */
        @JavascriptInterface
        public void printHtml(final String title, final String html) {
            runOnUiThread(() -> {
                WebView pv = new WebView(MainActivity.this);
                pv.setWebViewClient(new WebViewClient() {
                    private boolean sent = false;
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        if (sent) return;
                        sent = true;
                        PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                        if (pm != null) pm.print(title, view.createPrintDocumentAdapter(title), new PrintAttributes.Builder().build());
                    }
                });
                printView = pv;
                pv.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
            });
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // saved pages, notes and the job list
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);         // photos and backup files picked by the user come in as content:// URIs
        s.setSupportMultipleWindows(false);    // target=_blank links come through shouldOverrideUrlLoading

        UiModeManager ui = (UiModeManager) getSystemService(UI_MODE_SERVICE);
        boolean tv = ui != null && ui.getCurrentModeType() == Configuration.UI_MODE_TYPE_TELEVISION;
        isTv = tv;
        web.addJavascriptInterface(new Bridge(), "ShopApp");
        s.setUserAgentString(s.getUserAgentString() + " 944ShopApp" + (tv ? " 944ShopTV" : ""));

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));   // live site and other links open in the browser
                } catch (ActivityNotFoundException ignored) { }
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (pendingChooser != null) pendingChooser.onReceiveValue(null);
                pendingChooser = callback;
                boolean image = false;
                for (String t : params.getAcceptTypes()) if (t != null && t.startsWith("image")) image = true;
                Intent pick = new Intent(Intent.ACTION_GET_CONTENT);
                pick.addCategory(Intent.CATEGORY_OPENABLE);
                pick.setType(image ? "image/*" : "*/*");
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                Intent intent = Intent.createChooser(pick, image ? "Add photo" : "Choose file");
                pendingCapture = null;
                if (image && !isTv) {
                    try {
                        File dir = new File(getCacheDir(), "captures");
                        if (!dir.exists()) dir.mkdirs();
                        pendingCapture = new File(dir, "photo-" + System.currentTimeMillis() + ".jpg");
                        Uri out = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", pendingCapture);
                        Intent cam = new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE);
                        cam.putExtra(android.provider.MediaStore.EXTRA_OUTPUT, out);
                        cam.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        if (cam.resolveActivity(getPackageManager()) != null) intent.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{cam});
                    } catch (Exception ignored) { pendingCapture = null; }
                }
                try { chooser.launch(intent); }
                catch (ActivityNotFoundException e) { pendingChooser = null; callback.onReceiveValue(null); }
                return true;
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (web.canGoBack()) web.goBack();
                else { setEnabled(false); getOnBackPressedDispatcher().onBackPressed(); }
            }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("https://" + HOST + "/assets/www/index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }
}
