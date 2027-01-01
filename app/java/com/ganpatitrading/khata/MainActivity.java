package com.ganpatitrading.khata;

import android.Manifest;
import android.app.Activity;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.pdf.PdfDocument;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.telephony.SmsManager;
import android.text.TextPaint;
import android.text.TextUtils;
import android.util.AtomicFile;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;

/** Hosts the offline UI from assets and exposes the few phone features it needs. */
public class MainActivity extends Activity {
    private static final int REQ_SMS = 1, REQ_IMAGE = 2, REQ_EXPORT = 3, REQ_IMPORT = 4;
    private static final int FLAG_IMMUTABLE = 0x04000000;

    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingExport;
    private final ArrayList<String[]> pendingSms = new ArrayList<String[]>();
    private static int smsRequestCode = 0;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                return true; // the app never navigates away from its own page
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).setType("image/*");
                i.addCategory(Intent.CATEGORY_OPENABLE);
                try {
                    startActivityForResult(i, REQ_IMAGE);
                } catch (ActivityNotFoundException e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.onBack && window.onBack()", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String handled) {
                if (!"true".equals(handled)) finish();
            }
        });
    }

    @Override
    protected void onStop() {
        super.onStop();
        web.evaluateJavascript("window.onAppHidden && window.onAppHidden()", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.evaluateJavascript("window.onAppShown && window.onAppShown()", null);
    }

    private void toast(final String msg) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show();
            }
        });
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                web.evaluateJavascript(code, null);
            }
        });
    }

    private boolean hasSmsPermission() {
        return checkSelfPermission(Manifest.permission.SEND_SMS) == PackageManager.PERMISSION_GRANTED;
    }

    private void doSendSms(String number, String text, String name) {
        try {
            SmsManager sms = SmsManager.getDefault();
            ArrayList<String> parts = sms.divideMessage(text);
            ArrayList<PendingIntent> sent = new ArrayList<PendingIntent>();
            for (int i = 0; i < parts.size(); i++) {
                if (i < parts.size() - 1) {
                    sent.add(null);
                    continue;
                }
                Intent done = new Intent(this, SmsResultReceiver.class).putExtra("name", name);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? FLAG_IMMUTABLE : 0);
                int code = (int) (System.currentTimeMillis() & 0xffffff) + (smsRequestCode++);
                sent.add(PendingIntent.getBroadcast(this, code, done, flags));
            }
            sms.sendMultipartTextMessage(number, null, parts, sent, null);
        } catch (Exception e) {
            toast("SMS नहीं गया / SMS failed: " + name);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code != REQ_SMS) return;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
            for (String[] m : pendingSms) doSendSms(m[0], m[1], m[2]);
        } else {
            toast("SMS की अनुमति नहीं मिली। सेटिंग में 'SMS अनुमति' देखें।\nSMS permission denied. See Settings.");
        }
        pendingSms.clear();
    }

    @Override
    protected void onActivityResult(int req, int result, Intent data) {
        Uri uri = (result == RESULT_OK && data != null) ? data.getData() : null;
        if (req == REQ_IMAGE && fileCallback != null) {
            fileCallback.onReceiveValue(uri == null ? null : new Uri[]{uri});
            fileCallback = null;
        } else if (req == REQ_EXPORT) {
            if (uri != null && pendingExport != null) {
                try {
                    OutputStream out = getContentResolver().openOutputStream(uri, "wt");
                    try {
                        out.write(pendingExport.getBytes("UTF-8"));
                    } finally {
                        out.close();
                    }
                    js("window.onBackupSaved(true)");
                } catch (Exception e) {
                    js("window.onBackupSaved(false)");
                }
            }
            pendingExport = null;
        } else if (req == REQ_IMPORT && uri != null) {
            try {
                InputStream in = getContentResolver().openInputStream(uri);
                String text = new String(readAll(in), "UTF-8");
                js("window.onBackupLoaded(" + JSONObject.quote(text) + ")");
            } catch (Throwable e) {
                toast("फ़ाइल नहीं पढ़ी जा सकी / Could not read file");
            }
        }
    }

    private static byte[] readAll(InputStream in) throws IOException {
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return out.toByteArray();
        } finally {
            in.close();
        }
    }

    private File imageFile(String id) {
        if (id == null || !id.matches("[a-z0-9]{1,40}")) return null;
        File dir = new File(getFilesDir(), "img");
        dir.mkdirs();
        return new File(dir, id + ".jpg");
    }

    private File shareFile(String name) {
        File dir = new File(getCacheDir(), "share");
        dir.mkdirs();
        return new File(dir, name.replaceAll("[^A-Za-z0-9._-]", "_"));
    }

    /** Opens WhatsApp (or WhatsApp Business) on the customer's chat with a file attached. */
    private void shareFileTo(File f, String mime, String number, String caption, boolean whatsapp) {
        Uri uri = Uri.parse("content://com.ganpatitrading.khata.share/" + f.getName());
        Intent i = new Intent(Intent.ACTION_SEND).setType(mime);
        i.putExtra(Intent.EXTRA_STREAM, uri);
        i.putExtra(Intent.EXTRA_TEXT, caption);
        i.setClipData(ClipData.newRawUri("", uri));
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        if (whatsapp) {
            for (String pkg : new String[]{"com.whatsapp", "com.whatsapp.w4b"}) {
                Intent w = new Intent(i).setPackage(pkg);
                if (number.length() > 0) w.putExtra("jid", number + "@s.whatsapp.net");
                try {
                    startActivity(w);
                    return;
                } catch (ActivityNotFoundException ignored) {
                }
            }
            toast("WhatsApp नहीं मिला / WhatsApp not found");
        }
        startActivity(Intent.createChooser(i, "Share"));
    }

    private void open(Intent i) {
        try {
            startActivity(i);
        } catch (ActivityNotFoundException e) {
            toast("ऐप नहीं मिला / No app found");
        }
    }

    private class Bridge {
        @JavascriptInterface
        public String load() {
            AtomicFile f = new AtomicFile(new File(getFilesDir(), "khata.json"));
            if (!f.getBaseFile().exists() && !new File(getFilesDir(), "khata.json.bak").exists()) return "";
            try {
                return new String(f.readFully(), "UTF-8");
            } catch (IOException e) {
                return "ERROR";
            }
        }

        @JavascriptInterface
        public synchronized boolean save(String json) {
            AtomicFile f = new AtomicFile(new File(getFilesDir(), "khata.json"));
            FileOutputStream out = null;
            try {
                out = f.startWrite();
                out.write(json.getBytes("UTF-8"));
                f.finishWrite(out);
                return true;
            } catch (IOException e) {
                if (out != null) f.failWrite(out);
                return false;
            }
        }

        @JavascriptInterface
        public boolean saveImage(String id, String base64) {
            File f = imageFile(id);
            if (f == null) return false;
            try {
                FileOutputStream out = new FileOutputStream(f);
                try {
                    out.write(Base64.decode(base64, Base64.DEFAULT));
                } finally {
                    out.close();
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String getImage(String id) {
            File f = imageFile(id);
            if (f == null || !f.exists()) return "";
            try {
                return Base64.encodeToString(readAll(new FileInputStream(f)), Base64.NO_WRAP);
            } catch (IOException e) {
                return "";
            }
        }

        @JavascriptInterface
        public void sendSms(final String number, final String text, final String name) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (hasSmsPermission()) {
                        doSendSms(number, text, name);
                    } else {
                        pendingSms.add(new String[]{number, text, name});
                        requestPermissions(new String[]{Manifest.permission.SEND_SMS}, REQ_SMS);
                    }
                }
            });
        }

        @JavascriptInterface
        public boolean smsAllowed() {
            return hasSmsPermission();
        }

        @JavascriptInterface
        public void askSmsPermission() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    requestPermissions(new String[]{Manifest.permission.SEND_SMS}, REQ_SMS);
                }
            });
        }

        @JavascriptInterface
        public void appSettings() {
            open(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
        }

        @JavascriptInterface
        public void whatsapp(String number, String text) {
            open(new Intent(Intent.ACTION_VIEW,
                    Uri.parse("https://wa.me/" + number + "?text=" + Uri.encode(text))));
        }

        @JavascriptInterface
        public void smsApp(String number, String text) {
            Intent i = new Intent(Intent.ACTION_SENDTO, Uri.parse("smsto:" + number));
            i.putExtra("sms_body", text);
            open(i);
        }

        @JavascriptInterface
        public void dial(String number) {
            open(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + number)));
        }

        @JavascriptInterface
        public void shareImage(String base64, String number, String caption, boolean whatsapp) {
            try {
                File f = shareFile("payment-qr.png");
                FileOutputStream out = new FileOutputStream(f);
                try {
                    out.write(Base64.decode(base64, Base64.DEFAULT));
                } finally {
                    out.close();
                }
                shareFileTo(f, "image/png", number, caption, whatsapp);
            } catch (Exception e) {
                toast("QR भेजा नहीं जा सका / Could not share QR");
            }
        }

        @JavascriptInterface
        public void sharePdf(String json, String number) {
            try {
                File f = shareFile("statement.pdf");
                writeStatement(new JSONObject(json), f);
                shareFileTo(f, "application/pdf", number, "", number.length() > 0);
            } catch (Exception e) {
                toast("PDF नहीं बनी / Could not create PDF");
            }
        }

        @JavascriptInterface
        public void exportBackup(final String json, final String fileName) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    pendingExport = json;
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/json");
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.putExtra(Intent.EXTRA_TITLE, fileName);
                    try {
                        startActivityForResult(i, REQ_EXPORT);
                    } catch (ActivityNotFoundException e) {
                        toast("No file manager found");
                    }
                }
            });
        }

        @JavascriptInterface
        public void importBackup() {
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*");
            i.addCategory(Intent.CATEGORY_OPENABLE);
            try {
                startActivityForResult(i, REQ_IMPORT);
            } catch (ActivityNotFoundException e) {
                toast("No file manager found");
            }
        }
    }

    /** A4 statement: header, table of entries with running balance, closing total. */
    private void writeStatement(JSONObject d, File out) throws Exception {
        PdfDocument pdf = new PdfDocument();
        TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        JSONArray rows = d.getJSONArray("rows");
        JSONArray head = d.getJSONArray("head");
        int index = 0, pageNo = 1;
        do {
            PdfDocument.Page page = pdf.startPage(new PdfDocument.PageInfo.Builder(595, 842, pageNo++).create());
            Canvas c = page.getCanvas();
            p.setColor(0xFF0F1B3D);
            c.drawRect(0, 0, 595, 92, p);
            p.setColor(0xFFE4BE63);
            p.setTypeface(Typeface.DEFAULT_BOLD);
            p.setTextSize(22);
            c.drawText(d.getString("firm"), 36, 40, p);
            p.setColor(0xFFFFFFFF);
            p.setTypeface(Typeface.DEFAULT);
            p.setTextSize(11);
            c.drawText(d.getString("sub"), 36, 60, p);
            c.drawText(d.getString("customer"), 36, 78, p);

            int y = 120;
            p.setColor(0xFF0F1B3D);
            p.setTypeface(Typeface.DEFAULT_BOLD);
            row(c, p, head, y);
            p.setTypeface(Typeface.DEFAULT);
            c.drawLine(36, y + 7, 559, y + 7, p);
            y += 26;
            while (index < rows.length() && y < 770) {
                p.setColor(0xFF222222);
                row(c, p, rows.getJSONArray(index++), y);
                p.setColor(0xFFDDDDDD);
                c.drawLine(36, y + 7, 559, y + 7, p);
                y += 22;
            }
            if (index >= rows.length()) {
                p.setColor(0xFF0F1B3D);
                p.setTypeface(Typeface.DEFAULT_BOLD);
                p.setTextSize(14);
                c.drawText(d.getString("total"), 36, y + 22, p);
                p.setTextSize(11);
                p.setTypeface(Typeface.DEFAULT);
            }
            pdf.finishPage(page);
        } while (index < rows.length());
        FileOutputStream os = new FileOutputStream(out);
        try {
            pdf.writeTo(os);
        } finally {
            os.close();
            pdf.close();
        }
    }

    private void row(Canvas c, TextPaint p, JSONArray r, int y) throws Exception {
        p.setTextSize(10.5f);
        c.drawText(r.getString(0), 36, y, p);
        String detail = TextUtils.ellipsize(r.getString(1), p, 180, TextUtils.TruncateAt.END).toString();
        c.drawText(detail, 108, y, p);
        p.setTextAlign(Paint.Align.RIGHT);
        c.drawText(r.getString(2), 375, y, p);
        c.drawText(r.getString(3), 462, y, p);
        c.drawText(r.getString(4), 559, y, p);
        p.setTextAlign(Paint.Align.LEFT);
    }
}
