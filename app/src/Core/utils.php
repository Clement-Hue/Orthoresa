<?php

use App\Api\Mapper\MapperInterface;

/**
 * Transform an object or array of object thanks to a
 * data mapper
 * @param Object $val Object to transform
 * @param MapperInterface $mapper Mapper which will transform the object
 * @return array|mixed The object or array of objects transformed
 */
function transform($val, $mapper): mixed
{
    if ($mapper == null) return $val;
    $res = null;
    if (is_array($val)) {
        $res = [];
        foreach ($val as $v) {
            $res[] = $mapper($v);
        }
    } else {
        $res = $mapper($val);
    }
    return $res;
}