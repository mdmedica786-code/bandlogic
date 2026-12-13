package online.bandlogic.pronounce;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** The pronunciation search from bandlogic.online in a full-screen WebView: new words and videos arrive without app updates. */
public class MainActivity extends Activity {
    static final String HOME = "https://bandlogic.online/pronounce/german";
    WebView web;
    View fullscreen;
    WebChromeClient chrome;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);  // saved clips
        s.setMediaPlaybackRequiresUserGesture(false);  // clips start by themselves
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                // only page links leave the app; the YouTube player's own frames stay inside
                if (!r.isForMainFrame() || "bandlogic.online".equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));  // other sites open in the browser
                } catch (android.content.ActivityNotFoundException e) {
                    return false;
                }
                return true;
            }
        });
        web.setWebChromeClient(chrome = new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) {
                if ("bandlogic.online".equals(r.getOrigin().getHost())) {
                    if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != 0) requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, 1);
                    r.grant(r.getResources());  // "Your voice" recorder
                } else r.deny();
            }
            @Override public void onShowCustomView(View v, CustomViewCallback cb) {  // YouTube full screen
                fullscreen = v;
                ((FrameLayout) getWindow().getDecorView()).addView(v, new FrameLayout.LayoutParams(-1, -1));
            }
            @Override public void onHideCustomView() {
                ((FrameLayout) getWindow().getDecorView()).removeView(fullscreen);
                fullscreen = null;
            }
        });
        setContentView(web);
        Uri link = getIntent().getData();
        if (state != null) web.restoreState(state);
        else web.loadUrl(link != null ? link.toString() : HOME);
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override public void onBackPressed() {
        if (fullscreen != null) chrome.onHideCustomView();
        else if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
}
