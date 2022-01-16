<?php

namespace App\Api\Query;

use App\Api\Mapper\MapperInterface;
use Doctrine\ORM\QueryBuilder;

class  QueryHandler
{

    /**
     * @var QueryExtension[]
     */
    private array $extensions;
    private MapperInterface $mapper;

    public function __construct($mapper)
    {
        $this->extensions = [];
        $this->mapper = $mapper;
    }

    public function addExtension($extension): static
    {
        $this->extensions[] = $extension;
        return $this;
    }

    public function applyExtensions($query) {
        foreach ($this->extensions as $ext) {
            $ext->apply($query);
        }
    }


    private function serialize($val) {
        $res = null;
        if (is_array($val)) {
            $res = [];
            foreach ($val as $v) {
                $res[] = $this->mapper->transform($v);
            }
        } else {
            $res = $this->mapper->transform($val);
        }
        return $res;
    }

    public function execute(QueryBuilder $query) {
        $this->applyExtensions($query);
        return $this->serialize($query->getQuery()->getResult());
    }


}