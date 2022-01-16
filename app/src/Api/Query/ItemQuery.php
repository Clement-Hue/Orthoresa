<?php

namespace App\Api\Query;

use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;

class ItemQuery
{
    private ServiceEntityRepository $repo;

    public function __construct(ServiceEntityRepository $repo)
    {
        $this->repo = $repo;
    }

    public function __invoke($id )
    {
        return  $this->repo->createQueryBuilder("o")
            ->where("o.id = :id")
            ->setParameter("id", $id);
    }
}