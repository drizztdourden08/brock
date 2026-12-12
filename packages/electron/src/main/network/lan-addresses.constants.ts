/* @layer electron-main @kind constants */
const UNREACHABLE_ADDRESS = /^(127\.|169\.254\.|::1$|fe80:)/i;
const VIRTUAL_ADAPTER = /virtualbox|vbox|vmware|vmnet|vethernet|hyper-v|wsl|docker|veth|virbr|br-|loopback/i;

export { UNREACHABLE_ADDRESS, VIRTUAL_ADAPTER };
