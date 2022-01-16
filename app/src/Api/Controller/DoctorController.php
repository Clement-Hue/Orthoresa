<?php

namespace App\Api\Controller;

use App\Api\Mapper\DoctorMapper;
use App\Api\Query\CollectionQuery;
use App\Api\Query\Paginator;
use App\Api\Query\QueryHandler;
use App\Api\Resource\Doctor;
use App\Domain\Auth\Repository\DoctorRepository;
use Doctrine\ORM\QueryBuilder;
use Nelmio\ApiDocBundle\Annotation\Model;
use OpenApi\Attributes\Items;
use OpenApi\Attributes\JsonContent;
use OpenApi\Attributes\RequestBody;
use OpenApi\Attributes\Response;
use OpenApi\Attributes\Tag;
use PhpParser\Comment\Doc;
use Sensio\Bundle\FrameworkExtraBundle\Configuration\ParamConverter;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;

#[Route("/doctors")]
#[Tag("Doctors")]
class DoctorController extends AbstractController
{
    #[Route(methods: "POST", name: "doctor_registration" )]
    #[Response(response: 201, description: "register a doctor" ,content:  new  Model(type:Doctor::class))]
    #[ParamConverter('data', converter: "fos_rest.request_body")]
    #[RequestBody(content: new Model(type:RegisterDoctorRequest::class))]
    public function registerDoctor(RegisterDoctorRequest $data)  {
        $data->firstname = "salut";
        return $this->json([$data]);
    }

    #[Route(methods: "GET", name: "get_doctors" )]
    #[Response(response: 200, description: "Get all doctors" ,content:  new JsonContent(type: "array", items: new Items(new Model(type:Doctor::class))))]
    public function getAllDoctors(DoctorRepository $repo) {
        $handler = new QueryHandler(new DoctorMapper());
        $handler->addExtension(new Paginator(1,20));
        $query = new CollectionQuery($repo);
        return $this->json($handler->execute($query()));
    }
}