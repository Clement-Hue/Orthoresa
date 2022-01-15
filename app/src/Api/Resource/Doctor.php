<?php

namespace App\Api\Resource;

use ApiPlatform\Core\Annotation\ApiProperty;
use ApiPlatform\Core\Annotation\ApiResource;
use App\Api\Request\RegisterDoctor;
use Symfony\Component\Validator\Constraints\Email;

#[ApiResource(collectionOperations: [
    "post" => ["messenger" => "input", "input"=> RegisterDoctor::class, "method" => "POST"]
])]
class Doctor
{
    /**
     * @var integer
     */
    #[ApiProperty(identifier: true)]
    public $id;

    /**
     * @var string
     */
    public $firstname;

    /**
     * @var string
     */
    public $lastname;

    /**
     * @var string
     */
    #[Email]
    public $email;
}