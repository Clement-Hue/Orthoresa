<?php

namespace App\Api\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;

#[Route("/doctors")]
class DoctorController extends AbstractController
{
    #[Route(methods: "GET", name: "get_all_doctors" )]
    public function getAllDoctor() {
        return $this->json("ok");
    }
}