<?php

namespace App\Core\Bus;

use Symfony\Component\Messenger\MessageBusInterface;

class EventBus
{
    private MessageBusInterface $bus;

    public function __construct(MessageBusInterface $eventBus)
    {
        $this->bus = $eventBus;
    }

    public function dispatch(Event $event) {
        $this->bus->dispatch($event);
    }
}