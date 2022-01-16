<?php

namespace App\Api\Query;

interface QueryExtension
{
    public function apply($queryBuilder);
}