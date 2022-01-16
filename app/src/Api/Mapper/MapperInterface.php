<?php

namespace App\Api\Mapper;

/**
 * @template T
 */
interface MapperInterface
{
    /**
     * @param T $val
     * @return mixed
     */
    public function transform($val): mixed;
}