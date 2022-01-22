<?php

namespace App\Api\Controller;

use App\Api\Query\CollectionQuery;
use App\Api\Query\QueryHandler;
use App\Domain\Setting\Repository\SettingRepository;
use OpenApi\Attributes\Tag;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;

#[Route("/settings")]
#[Tag("Settings")]
class SettingController extends AbstractController
{

    #[Route(methods: "GET", name: "get_all_settings")]
    public function getAllSetting(SettingRepository $repo, QueryHandler $handler) {
        $query = new CollectionQuery($repo);
        return $this->json($handler->execute($query()));
    }

}