<?php

namespace App\Api\Mapper;

interface MapperInterface
{
    public function __invoke($val): mixed;
}