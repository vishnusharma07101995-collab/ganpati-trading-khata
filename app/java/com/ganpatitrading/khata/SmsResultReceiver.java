package com.ganpatitrading.khata;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.widget.Toast;

public class SmsResultReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String name = intent.getStringExtra("name");
        String msg = getResultCode() == Activity.RESULT_OK
                ? "SMS भेज दिया / SMS sent: " + name
                : "SMS नहीं गया / SMS failed: " + name + "\nबैलेंस और SMS वाली सिम जाँचें";
        Toast.makeText(context, msg, Toast.LENGTH_LONG).show();
    }
}
