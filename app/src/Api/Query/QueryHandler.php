<?php

namespace App\Api\Query;

use Doctrine\ORM\QueryBuilder;

class  QueryHandler
{

    /**
     * @var QueryExtension[]
     */
    private array $extensions;

    public function __construct()
    {
        $this->extensions = [];
    }

    public function addExtension($extension): self
    {
        $this->extensions[] = $extension;
        return $this;
    }

    public function applyExtensions($query) {
        foreach ($this->extensions as $ext) {
            $ext->apply($query);
        }
    }

    public function execute(QueryBuilder $query, $mapper=null) {
        $this->applyExtensions($query);
        return transform($query->getQuery()->getResult(), $mapper);
    }


}