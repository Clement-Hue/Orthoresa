import { EventApi, Duration, View } from '@fullcalendar/core';

export interface EventDropInfo {
    el: HTMLElement;
    event: EventApi;
    oldEvent: EventApi;
    delta: Duration;
    revert: () => void;
    jsEvent: globalThis.Event;
    view: View;
}

export interface SelectedCell {
    start: Date;
    end: Date;
    startStr: string;
    endStr: string;
    allDay: boolean;
    resource?: any;
    jsEvent: MouseEvent;
    view: View;
}

export interface EventClick {
    el: HTMLElement;
    event: EventApi;
    jsEvent: MouseEvent;
    view: View;
}

export interface EventResizeInfo {
    el: HTMLElement;
    startDelta: Duration;
    endDelta: Duration;
    prevEvent: EventApi;
    event: EventApi;
    revert: () => void;
    jsEvent: globalThis.Event;
    view: View;
}

export enum Type {
    abs = 'abs',
    rdv = 'rdv',
}

export enum Mode {
    edit = 'edit',
    add = 'add',
    detail = 'detail',
}
