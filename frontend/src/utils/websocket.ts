import ReconnectingWebSocket, { ErrorEvent, Event } from 'reconnecting-websocket';

export default class WebSocket {
    observers: Function[];

    socket?: ReconnectingWebSocket;

    constructor(private endpoint: string, private token:string | null, private options: Options) {
        this.observers = [];
    }

    connect() {
        this.socket = new ReconnectingWebSocket(`${this.endpoint}?token=${this.token}`, undefined, this.options);
        this.socket.onopen = (e: Event) => { console.log('connecté', e); };
        // websocket onopen event listener
        this.socket.onmessage = (e: MessageEvent) => {
            const data = JSON.parse(e.data);
            this.observers.forEach((obs) => obs(data));
        };
        // websocket onclose event listener
        this.socket.onclose = () => { console.log('Socket fermé'); };

        // websocket onerror event listener
        this.socket.onerror = (error: ErrorEvent) => { console.error('le socket a rencontré une erreur', error); };
    }

    close() {
        this.socket?.close();
    }

    onMessage(cb: (d: any) => void) {
        this.observers.push(cb);
    }
}

interface Options {
    connectionTimeout : number
    maxRetries : number
}
