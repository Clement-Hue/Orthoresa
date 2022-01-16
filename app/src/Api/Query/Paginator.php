<?php

namespace App\Api\Query;

class Paginator implements QueryExtension
{
    /**
     * @var int
     */
    private int $itemPerPage;
    /**
     * @var int
     */
    private int $page;

    public function __construct($page = 1, $itemPerPage =20)
    {
        $this->page = $page;
        $this->itemPerPage = $itemPerPage;
    }

    public function apply($queryBuilder)
    {
        return $queryBuilder->setFirstResult(($this->page -1) * $this->itemPerPage)
            ->setMaxResults($this->itemPerPage);
    }
}