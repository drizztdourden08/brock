package com.drizztdourden08.brock.randomizer;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.getcapacitor.JSObject;

import java.util.function.Consumer;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;

final class LobbySocket extends WebSocketListener {

    private static final int NORMAL_CLOSE_CODE = 1000;
    private static final int ABNORMAL_CLOSE_CODE = 1006;

    private final String id;
    private final Consumer<JSObject> push;
    private WebSocket socket;
    private boolean opened;
    private boolean dropped;
    private boolean ended;

    LobbySocket(String id, Consumer<JSObject> push) {
        this.id = id;
        this.push = push;
    }

    synchronized void open(OkHttpClient client, Request request) {
        socket = client.newWebSocket(request, this);
    }

    synchronized void send(String data) {
        if (opened) socket.send(data);
    }

    synchronized boolean closeOpened() {
        if (opened) socket.close(NORMAL_CLOSE_CODE, null);
        else drop();
        return opened;
    }

    synchronized void drop() {
        dropped = true;
        socket.cancel();
    }

    @Override
    public synchronized void onOpen(@NonNull WebSocket webSocket, @NonNull Response response) {
        opened = true;
        emit(event("open"));
    }

    @Override
    public synchronized void onMessage(@NonNull WebSocket webSocket, @NonNull String text) {
        emit(event("message").put("text", text));
    }

    @Override
    public synchronized void onClosing(@NonNull WebSocket webSocket, int code, @NonNull String reason) {
        webSocket.close(NORMAL_CLOSE_CODE, null);
        end(code);
    }

    @Override
    public synchronized void onFailure(@NonNull WebSocket webSocket, @NonNull Throwable error, @Nullable Response response) {
        if (!ended) emit(event("error"));
        end(ABNORMAL_CLOSE_CODE);
    }

    private void end(int code) {
        if (ended) return;
        ended = true;
        emit(event("close").put("code", code));
    }

    private JSObject event(String kind) {
        return new JSObject().put("id", id).put("kind", kind);
    }

    private void emit(JSObject event) {
        if (!dropped) push.accept(event);
    }
}
