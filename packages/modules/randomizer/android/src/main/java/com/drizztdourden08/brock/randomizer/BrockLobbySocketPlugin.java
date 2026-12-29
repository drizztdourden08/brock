package com.drizztdourden08.brock.randomizer;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

import okhttp3.OkHttpClient;
import okhttp3.Request;

@CapacitorPlugin(name = "BrockLobbySocket")
public class BrockLobbySocketPlugin extends Plugin {

    private static final String EVENT = "socket";
    private static final long OPEN_TIMEOUT_SECONDS = 10;

    private final Map<String, LobbySocket> live = new ConcurrentHashMap<>();
    private final OkHttpClient client = new OkHttpClient.Builder().callTimeout(OPEN_TIMEOUT_SECONDS, TimeUnit.SECONDS).build();

    @PluginMethod
    public void open(PluginCall call) {
        String id = call.getString("id");
        String url = call.getString("url");
        if (id == null || url == null) {
            call.reject("A lobby socket needs an id and a url.");
            return;
        }
        Request request;
        try {
            request = new Request.Builder().url(url).build();
        } catch (IllegalArgumentException error) {
            call.reject("The lobby address is not valid.");
            return;
        }
        LobbySocket socket = new LobbySocket(id, this::push);
        live.put(id, socket);
        socket.open(client, request);
        call.resolve();
    }

    @PluginMethod
    public void send(PluginCall call) {
        LobbySocket socket = find(call);
        String data = call.getString("data");
        if (socket != null && data != null) socket.send(data);
        call.resolve();
    }

    @PluginMethod
    public void close(PluginCall call) {
        LobbySocket socket = find(call);
        if (socket != null && !socket.closeOpened()) live.remove(call.getString("id"));
        call.resolve();
    }

    @Override
    public void removeAllListeners() {
        super.removeAllListeners();
        dropAll();
    }

    @Override
    protected void handleOnDestroy() {
        dropAll();
        client.dispatcher().executorService().shutdown();
    }

    private LobbySocket find(PluginCall call) {
        String id = call.getString("id");
        return id == null ? null : live.get(id);
    }

    private void dropAll() {
        for (LobbySocket socket : live.values()) socket.drop();
        live.clear();
    }

    private void push(JSObject event) {
        if ("close".equals(event.getString("kind"))) live.remove(event.getString("id"));
        notifyListeners(EVENT, event);
    }
}
