<?php

namespace App\Core\Bus;

use App\Exception\ApplicationException;
use Symfony\Component\Messenger\Exception\HandlerFailedException;
use Symfony\Component\Messenger\HandleTrait;
use Symfony\Component\Messenger\MessageBusInterface;

class CommandBus
{
    use HandleTrait;

    public function __construct(MessageBusInterface $commandBus)
    {
        $this->messageBus = $commandBus;
    }

    /**
     * Dispatch the command to the handler
     * @param Command $command
     * @param callable $onError call when an error occur during the command process
     * @return mixed The command return's value
     */
    public function dispatch(Command $command, $onError = null): mixed
    {
        try {
            return $this->handle($command);
        } catch(HandlerFailedException $exc) {
            if ($onError !== null) {
                return $onError($exc->getPrevious());
            }
            throw $exc;
        }
    }

}