/* @layer electron-main @kind constants */
const UNREACHABLE_ADDRESS = /^(127\.|169\.254\.|::1$|fe80:)/i;
const VIRTUAL_ADAPTER = /virtualbox|vbox|vmware|vmnet|vethernet|hyper-v|wsl|docker|veth|virbr|br-|loopback/i;
const VIRTUAL_MAC = /^(0a:00:27|00:50:56|00:0c:29|00:05:69|00:15:5d|00:1c:42):/i;

export { UNREACHABLE_ADDRESS, VIRTUAL_ADAPTER, VIRTUAL_MAC };
