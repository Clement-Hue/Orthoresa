<?php

namespace App\Api\Core;


use App\Exception\ValidationException;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;

class ApiExceptionSubscriber implements EventSubscriberInterface
{

    public function onKernelException(ExceptionEvent $event)
    {
        $e = $event->getThrowable();
        $res = null;
        if ($e instanceof ValidationException) {
            $res = $this->handleValidationException($e);
        }
        if ($res !== null) {
            $event->setResponse($res);
        }
    }

    private function handleValidationException(\Throwable $e) {
        foreach ($e->getErrors() as $err) {
            $errors[] = [
                "field" => $err->getPropertyPath(),
                "message" => $err->getMessage(),
                "code" => $err->getCode()
            ];
        }
        return new JsonResponse(["errors" => $errors], 400);
    }

    public static function getSubscribedEvents()
    {
        return [
            KernelEvents::EXCEPTION => "onKernelException"
        ];
    }
}