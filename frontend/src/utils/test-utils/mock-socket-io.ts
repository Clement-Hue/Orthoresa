// eslint-disable-next-line max-classes-per-file
import { SocketEvent } from 'types';

interface Subscriber {
    [key:string]: Function[]
}

class SocketServer {
    private socketClient: MockSocketIo;

    constructor(socketClient: MockSocketIo) {
        this.socketClient = socketClient;
    }

    emit(event: SocketEvent, data: any) {
        this.socketClient.subscribers[event]?.forEach((fn) => fn(data));
    }
}

export default class MockSocketIo {
    public socketServer: SocketServer;

    public subscribers: Subscriber = {};

    constructor() {
        this.socketServer = new SocketServer(this);
    }

    on(event: string, fn: Function) {
        this.subscribers[event] = [...(this.subscribers[event] ?? []), fn];
    }

    off(event: string) {
        this.subscribers[event] = [];
    }

    disconnect = jest.fn();
}
