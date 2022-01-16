<?php

namespace App\Api\Query;

use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;

class CollectionQuery
{
    private ServiceEntityRepository $repo;

    public function __construct(ServiceEntityRepository $repo)
    {
        $this->repo = $repo;
    }

    public function __invoke()
    {
        return $this->repo->createQueryBuilder("o");
    }

}