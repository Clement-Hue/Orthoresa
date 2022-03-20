import { EventApi, Duration, ViewApi } from '@fullcalendar/core';

export interface EventDropInfo {
    el: HTMLElement;
    event: EventApi;
    oldEvent: EventApi;
    delta: Duration;
    revert: () => void;
    jsEvent: globalThis.Event;
    view: ViewApi;
}

export interface SelectedCell {
    start: Date;
    end: Date;
    startStr: string;
    endStr: string;
    allDay: boolean;
    resource?: any;
    jsEvent: MouseEvent;
    view: ViewApi;
}

export interface EventClick {
    el: HTMLElement;
    event: EventApi;
    jsEvent: MouseEvent;
    view: ViewApi;
}

export interface EventResizeInfo {
    el: HTMLElement;
    startDelta: Duration;
    endDelta: Duration;
    prevEvent: EventApi;
    event: EventApi;
    revert: () => void;
    jsEvent: globalThis.Event;
    view: ViewApi;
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
