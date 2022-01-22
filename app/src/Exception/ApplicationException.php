<?php

namespace App\Exception;


class ApplicationException extends \RuntimeException
{
    /**
     * @var mixed|null
     */
    private mixed $field;

    public function __construct(string $message  , int $code , $field=null)
    {
        parent::__construct($message, $code, null);
        $this->field = $field;
    }

    /**
     * @param mixed|null $field
     */
    public function setField(mixed $field): void
    {
        $this->field = $field;
    }

    /**
     * @return mixed|null
     */
    public function getField(): mixed
    {
        return $this->field;
    }
}