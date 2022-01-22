<?php

namespace App\Api\Request;

use Symfony\Component\Validator\Constraints as Assert;

class RegisterDoctorRequest
{
    #[Assert\NotBlank]
    public string $firstname;
    #[Assert\NotBlank]
    public string $lastname;
    public string $email;
}