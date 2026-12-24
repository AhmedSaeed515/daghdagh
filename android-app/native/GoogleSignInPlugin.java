package com.daghdagh.app;

import androidx.annotation.NonNull;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.credentials.exceptions.NoCredentialException;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.libraries.identity.googleid.GetGoogleIdOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import java.util.concurrent.Executor;
import java.util.concurrent.Executors;

/**
 * Native Google sign-in for the bundled app.
 *
 * Returns a Google ID token to the web layer, which hands it to the Firebase JS SDK with
 * signInWithCredential. Firebase state stays entirely in the web layer, so the rest of the app
 * behaves exactly as it does on the web.
 *
 * Google blocks OAuth inside embedded webviews (403 disallowed_useragent), which is why the
 * popup and redirect flows cannot complete from the app; Credential Manager is the path Google
 * documents for apps.
 */
@CapacitorPlugin(name = "GoogleSignIn")
public class GoogleSignInPlugin extends Plugin {

    private final Executor executor = Executors.newSingleThreadExecutor();

    @PluginMethod
    public void signIn(PluginCall call) {
        final String serverClientId = call.getString("serverClientId", "");
        if (serverClientId.isEmpty()) {
            call.reject("missing-server-client-id");
            return;
        }

        final CredentialManager manager = CredentialManager.create(getContext());
        final GetGoogleIdOption option = new GetGoogleIdOption.Builder()
                .setServerClientId(serverClientId)
                .setFilterByAuthorizedAccounts(false)
                .setAutoSelectEnabled(false)
                .build();
        final GetCredentialRequest request = new GetCredentialRequest.Builder()
                .addCredentialOption(option)
                .build();

        manager.getCredentialAsync(
                getContext(),
                request,
                null,
                executor,
                new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                    @Override
                    public void onResult(@NonNull GetCredentialResponse result) {
                        Credential credential = result.getCredential();
                        if (credential instanceof CustomCredential
                                && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
                                        .equals(credential.getType())) {
                            try {
                                GoogleIdTokenCredential google =
                                        GoogleIdTokenCredential.createFrom(
                                                ((CustomCredential) credential).getData());
                                JSObject ret = new JSObject();
                                ret.put("idToken", google.getIdToken());
                                ret.put("email", google.getId());
                                call.resolve(ret);
                            } catch (Exception e) {
                                call.reject("token-parse-failed", e);
                            }
                        } else {
                            call.reject("unexpected-credential-type");
                        }
                    }

                    @Override
                    public void onError(@NonNull GetCredentialException e) {
                        if (e instanceof GetCredentialCancellationException) {
                            call.reject("cancelled");
                        } else if (e instanceof NoCredentialException) {
                            call.reject("no-credential");
                        } else {
                            call.reject("signin-failed: " + e.getMessage());
                        }
                    }
                });
    }
}
